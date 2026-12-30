"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import {
  contactSchema,
  type ContactFieldErrorCode,
} from "@/lib/validations/contact";

export type ContactStatusCode =
  | "SENT"
  | "VALIDATION_ERROR"
  | "RATE_LIMITED"
  | "SERVICE_UNAVAILABLE"
  | "DELIVERY_FAILED";

export interface ContactActionState {
  success: boolean;
  code?: ContactStatusCode;
  fieldErrors?: {
    name?: ContactFieldErrorCode[];
    email?: ContactFieldErrorCode[];
    message?: ContactFieldErrorCode[];
  };
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 3;
const RATE_LIMIT_MAX_KEYS = 500;

const submissionHistory = new Map<string, number[]>();

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/`/g, "&#96;");
}

function sanitizeHeaderValue(input: string, maxLength: number): string {
  return input.replace(/[\r\n]+/g, " ").trim().slice(0, maxLength);
}

function isFieldErrorCode(value: string): value is ContactFieldErrorCode {
  return (
    value === "NAME_MIN" ||
    value === "NAME_MAX" ||
    value === "EMAIL_VALID" ||
    value === "MESSAGE_MIN" ||
    value === "MESSAGE_MAX"
  );
}

function filterFieldErrorCodes(
  values?: string[]
): ContactFieldErrorCode[] | undefined {
  if (!values || values.length === 0) return undefined;
  const valid = values.filter(isFieldErrorCode);
  return valid.length > 0 ? valid : undefined;
}

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  // Prune expired keys when approaching bounded map ceiling
  if (submissionHistory.size >= RATE_LIMIT_MAX_KEYS) {
    for (const [key, timestamps] of submissionHistory.entries()) {
      const recent = timestamps.filter((ts) => ts > windowStart);
      if (recent.length === 0) {
        submissionHistory.delete(key);
      } else {
        submissionHistory.set(key, recent);
      }
    }
    if (submissionHistory.size >= RATE_LIMIT_MAX_KEYS) {
      const oldestKey = submissionHistory.keys().next().value;
      if (oldestKey !== undefined) {
        submissionHistory.delete(oldestKey);
      }
    }
  }

  const existing = (submissionHistory.get(clientKey) || []).filter(
    (ts) => ts > windowStart
  );

  if (existing.length >= RATE_LIMIT_MAX_REQUESTS) {
    submissionHistory.set(clientKey, existing);
    return false;
  }

  existing.push(now);
  submissionHistory.set(clientKey, existing);
  return true;
}

async function resolveClientKey(): Promise<string> {
  try {
    const reqHeaders = await headers();
    const forwarded = reqHeaders.get("x-forwarded-for");
    const firstIp = forwarded?.split(",")[0]?.trim();
    const realIp = reqHeaders.get("x-real-ip")?.trim();
    const rawKey = firstIp || realIp || "anonymous";
    return rawKey.slice(0, 64);
  } catch {
    return "anonymous";
  }
}

export async function submitContactForm(
  _prevState: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  // 1. Silent Honeypot Anti-Spam Guard
  const honeypot = formData.get("website");
  if (typeof honeypot === "string" && honeypot.trim().length > 0) {
    return {
      success: true,
      code: "SENT",
    };
  }

  // 2. Lightweight Bounded Rate Limit Guard
  const clientKey = await resolveClientKey();
  if (!checkRateLimit(clientKey)) {
    return {
      success: false,
      code: "RATE_LIMITED",
    };
  }

  // 3. Strict Schema Validation
  const rawData = {
    name: typeof formData.get("name") === "string" ? formData.get("name") : "",
    email:
      typeof formData.get("email") === "string" ? formData.get("email") : "",
    message:
      typeof formData.get("message") === "string"
        ? formData.get("message")
        : "",
    website: "",
  };

  const parsed = contactSchema.safeParse(rawData);

  if (!parsed.success) {
    const flat = parsed.error.flatten().fieldErrors;
    return {
      success: false,
      code: "VALIDATION_ERROR",
      fieldErrors: {
        name: filterFieldErrorCodes(flat.name),
        email: filterFieldErrorCodes(flat.email),
        message: filterFieldErrorCodes(flat.message),
      },
    };
  }

  const { name, email, message } = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;
  const recipientEmail = process.env.CONTACT_EMAIL;

  if (!apiKey || !recipientEmail) {
    console.error("Contact form service configuration incomplete.");
    return {
      success: false,
      code: "SERVICE_UNAVAILABLE",
    };
  }

  // 4. Strict HTML Entity & Header Sanitization (Zero HTML/CSS/CRLF Injection)
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message);
  const safeSubject = sanitizeHeaderValue(
    `New Enterprise Inquiry from ${name}`,
    160
  );

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: recipientEmail,
      replyTo: email,
      subject: safeSubject,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <!DOCTYPE html>
        <html lang="en">
          <head>
            <meta charset="utf-8">
            <style>
              body {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
                background-color: #050914;
                color: #ffffff;
                padding: 24px;
                margin: 0;
              }
              .card {
                background-color: #0B132B;
                border: 1px solid #D4AF37;
                border-radius: 12px;
                padding: 24px;
                max-width: 600px;
                margin: 0 auto;
              }
              .header {
                border-bottom: 1px solid rgba(212, 175, 55, 0.2);
                padding-bottom: 16px;
                margin-bottom: 20px;
              }
              .title {
                font-size: 20px;
                font-weight: bold;
                color: #D4AF37;
                margin: 0;
              }
              .field {
                margin-bottom: 16px;
              }
              .label {
                font-size: 13px;
                color: #94A3B8;
                margin-bottom: 4px;
              }
              .value {
                font-size: 15px;
                color: #F1F5F9;
                line-height: 1.6;
              }
              .message-box {
                background-color: rgba(28, 37, 65, 0.5);
                border: 1px solid rgba(212, 175, 55, 0.15);
                border-radius: 8px;
                padding: 16px;
                margin-top: 8px;
                white-space: pre-wrap;
                word-break: break-word;
              }
              .footer {
                margin-top: 24px;
                font-size: 12px;
                color: #64748B;
                text-align: center;
              }
            </style>
          </head>
          <body>
            <div class="card">
              <div class="header">
                <h1 class="title">New Enterprise Portfolio Inquiry</h1>
              </div>
              <div class="field">
                <div class="label">Sender Name:</div>
                <div class="value">${safeName}</div>
              </div>
              <div class="field">
                <div class="label">Sender Email:</div>
                <div class="value" dir="ltr">${safeEmail}</div>
              </div>
              <div class="field">
                <div class="label">Message:</div>
                <div class="value message-box">${safeMessage}</div>
              </div>
              <div class="footer">
                Sent via Mahdi Mohebi Nia Portfolio Contact Form
              </div>
            </div>
          </body>
        </html>
      `,
    });

    if (error) {
      console.error("Resend API delivery error.");
      return {
        success: false,
        code: "DELIVERY_FAILED",
      };
    }

    return {
      success: true,
      code: "SENT",
    };
  } catch {
    console.error("Unexpected error during contact form email dispatch.");
    return {
      success: false,
      code: "DELIVERY_FAILED",
    };
  }
}
