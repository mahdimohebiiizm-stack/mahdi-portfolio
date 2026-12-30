"use client";

import React, { useActionState, useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type {
  ContactFieldErrorCode,
  ContactFormData,
} from "@/lib/validations/contact";
import {
  submitContactForm,
  type ContactActionState,
  type ContactStatusCode,
} from "@/app/actions/contact";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import FadeInUp from "@/components/ui/motion/FadeInUp";
import type { ContactDict } from "@/lib/dictionary";

interface ContactProps {
  dict: ContactDict;
}

const initialActionState: ContactActionState = {
  success: false,
};

function resolveFieldError(
  code: ContactFieldErrorCode | undefined,
  validation: ContactDict["validation"]
): string | undefined {
  switch (code) {
    case "NAME_MIN":
      return validation.nameMin;
    case "NAME_MAX":
      return validation.nameMax;
    case "EMAIL_VALID":
      return validation.emailValid;
    case "MESSAGE_MIN":
      return validation.messageMin;
    case "MESSAGE_MAX":
      return validation.messageMax;
    default:
      return undefined;
  }
}

function resolveStatusMessage(
  code: ContactStatusCode | undefined,
  messages: ContactDict["messages"]
): string | undefined {
  switch (code) {
    case "SENT":
      return messages.success;
    case "RATE_LIMITED":
      return messages.rateLimited;
    case "SERVICE_UNAVAILABLE":
      return messages.serviceUnavailable;
    case "VALIDATION_ERROR":
      return messages.validationFailed;
    case "DELIVERY_FAILED":
      return messages.error;
    default:
      return undefined;
  }
}

export default function Contact({ dict }: ContactProps) {
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialActionState
  );

  const localizedSchema = useMemo(
    () =>
      z.object({
        name: z
          .string()
          .trim()
          .min(2, dict.validation.nameMin)
          .max(100, dict.validation.nameMax),
        email: z
          .string()
          .trim()
          .max(254, dict.validation.emailValid)
          .email(dict.validation.emailValid),
        message: z
          .string()
          .trim()
          .min(10, dict.validation.messageMin)
          .max(500, dict.validation.messageMax),
        website: z.string().optional(),
      }),
    [dict.validation]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(localizedSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = (data: ContactFormData) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("message", data.message);
    formData.append("website", data.website || "");

    React.startTransition(() => {
      formAction(formData);
    });
  };

  useEffect(() => {
    if (state.success) {
      reset();
    }
  }, [state.success, reset]);

  const statusMessage = resolveStatusMessage(state.code, dict.messages);
  const nameError =
    errors.name?.message ||
    resolveFieldError(state.fieldErrors?.name?.[0], dict.validation);
  const emailError =
    errors.email?.message ||
    resolveFieldError(state.fieldErrors?.email?.[0], dict.validation);
  const messageError =
    errors.message?.message ||
    resolveFieldError(state.fieldErrors?.message?.[0], dict.validation);

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <Container>
        <FadeInUp>
          <SectionHeader
            title={dict.header.title}
            accentWord={dict.header.accentWord}
            subtitle={dict.header.subtitle}
          />
        </FadeInUp>

        <FadeInUp
          delay={0.15}
          className="max-w-2xl mx-auto mt-14 min-w-0 max-w-full"
        >
          <GlassCard className="p-5 sm:p-8 md:p-10 min-w-0 max-w-full border border-gold/20 shadow-2xl shadow-navy-dark/60">
            {state.success && statusMessage && (
              <div
                role="status"
                className="mb-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-400 text-sm flex items-center gap-3"
              >
                <svg
                  className="w-5 h-5 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="font-medium">{statusMessage}</span>
              </div>
            )}

            {!state.success && statusMessage && (
              <div
                role="alert"
                className="mb-6 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-rose-400 text-sm flex items-center gap-3"
              >
                <svg
                  className="w-5 h-5 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="font-medium">{statusMessage}</span>
              </div>
            )}

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="flex flex-col gap-6"
            >
              {/* Silent Honeypot Anti-Spam Field (Hidden from humans & screen readers) */}
              <div
                className="sr-only"
                aria-hidden="true"
              >
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("website")}
                />
              </div>

              {/* Name Field */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-name"
                  className="text-sm font-medium text-slate-200"
                >
                  {dict.form.nameLabel}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder={dict.form.namePlaceholder}
                  aria-invalid={Boolean(nameError)}
                  aria-describedby={nameError ? "name-error" : undefined}
                  {...register("name")}
                  className="w-full rounded-xl bg-navy/80 border border-gold/20 px-4 py-3 text-white placeholder-slate-500 transition-all duration-200 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/50 focus:bg-navy/95"
                />
                {nameError && (
                  <p
                    id="name-error"
                    className="text-xs text-rose-400 font-medium"
                  >
                    {nameError}
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-email"
                  className="text-sm font-medium text-slate-200"
                >
                  {dict.form.emailLabel}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  dir="ltr"
                  placeholder={dict.form.emailPlaceholder}
                  aria-invalid={Boolean(emailError)}
                  aria-describedby={emailError ? "email-error" : undefined}
                  {...register("email")}
                  className="w-full rounded-xl bg-navy/80 border border-gold/20 px-4 py-3 text-left font-mono text-white placeholder-slate-500 transition-all duration-200 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/50 focus:bg-navy/95"
                />
                {emailError && (
                  <p
                    id="email-error"
                    className="text-xs text-rose-400 font-medium"
                  >
                    {emailError}
                  </p>
                )}
              </div>

              {/* Message Field */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-message"
                  className="text-sm font-medium text-slate-200"
                >
                  {dict.form.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder={dict.form.messagePlaceholder}
                  aria-invalid={Boolean(messageError)}
                  aria-describedby={messageError ? "message-error" : undefined}
                  {...register("message")}
                  className="w-full rounded-xl bg-navy/80 border border-gold/20 px-4 py-3 text-white placeholder-slate-500 transition-all duration-200 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/50 focus:bg-navy/95 resize-none"
                />
                {messageError && (
                  <p
                    id="message-error"
                    className="text-xs text-rose-400 font-medium"
                  >
                    {messageError}
                  </p>
                )}
              </div>

              {/* Submit Button with Dominant Primary CTA Glow */}
              <div className="pt-2 relative group">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-0.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 opacity-60 blur-sm group-hover:opacity-100 transition-opacity duration-300 animate-pulse -z-10"
                />
                <Button
                  type="submit"
                  variant="primary"
                  disabled={isPending}
                  className="relative w-full py-3.5 text-base font-bold bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-300 text-navy-dark shadow-xl shadow-gold/30 hover:shadow-gold/50 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {isPending ? (
                    <>
                      <span className="w-4 h-4 border-2 border-navy-dark border-t-transparent rounded-full animate-spin" />
                      <span>{dict.form.submittingBtn}</span>
                    </>
                  ) : (
                    <span>{dict.form.submitBtn}</span>
                  )}
                </Button>
              </div>
            </form>
          </GlassCard>
        </FadeInUp>
      </Container>
    </section>
  );
}
