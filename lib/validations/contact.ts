import { z } from "zod";

export type ContactFieldErrorCode =
  | "NAME_MIN"
  | "NAME_MAX"
  | "EMAIL_VALID"
  | "MESSAGE_MIN"
  | "MESSAGE_MAX";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "NAME_MIN")
    .max(100, "NAME_MAX"),
  email: z
    .string()
    .trim()
    .max(254, "EMAIL_VALID")
    .email("EMAIL_VALID"),
  message: z
    .string()
    .trim()
    .min(10, "MESSAGE_MIN")
    .max(500, "MESSAGE_MAX"),
  website: z.string().optional().default(""),
});

export type ContactFormData = z.input<typeof contactSchema>;
