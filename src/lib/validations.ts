import { z } from "zod";

/* Shared by the browser form AND the API route, so the rules can never drift.
 * The API route ALWAYS re-validates: frontend validation is only for UX. */

export const CONTACT_LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  subject: { min: 3, max: 120 },
  message: { min: 10, max: 2000 },
} as const;

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.name.min, "Please enter your full name.")
    .max(CONTACT_LIMITS.name.max, `Name must be at most ${CONTACT_LIMITS.name.max} characters.`),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(CONTACT_LIMITS.email.max, "That email address is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  subject: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.subject.min, "Please add a short subject.")
    .max(CONTACT_LIMITS.subject.max, `Subject must be at most ${CONTACT_LIMITS.subject.max} characters.`),
  message: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.message.min, `Message should be at least ${CONTACT_LIMITS.message.min} characters.`)
    .max(CONTACT_LIMITS.message.max, `Message must be at most ${CONTACT_LIMITS.message.max} characters.`),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

/** What the browser actually POSTs: the form + two anti-spam signals. */
export const contactApiSchema = contactFormSchema.extend({
  /** Honeypot — real people never see or fill this field. */
  website: z.string().max(0, "Spam detected.").optional().default(""),
  /** Epoch ms when the form was rendered — bots submit instantly. */
  startedAt: z.number().int().positive(),
});

export type ContactApiPayload = z.infer<typeof contactApiSchema>;

/* ── Sanitisation ───────────────────────────────────────────────── */

// Control chars (except \n, \t), zero-width and bidi-override characters.
const INVISIBLE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F​-‏‪-‮⁦-⁩﻿]/g;
const HTML_TAG = /<\/?[a-z!][^>]*>/gi;

/**
 * Normalises user text for safe storage and e-mail:
 * strips invisible/control characters and HTML tags, and (for single-line
 * fields) removes newlines to rule out e-mail header injection.
 * Output is plain text — it is HTML-escaped again wherever it is rendered.
 */
export function sanitizeText(value: string, { multiline = false }: { multiline?: boolean } = {}): string {
  let v = value.replace(INVISIBLE, "").replace(HTML_TAG, "");
  v = multiline ? v.replace(/\r\n?/g, "\n").replace(/\n{3,}/g, "\n\n") : v.replace(/\s+/g, " ");
  return v.trim();
}

const URL_PATTERN = /(https?:\/\/|www\.)\S+/gi;

/** Cheap, dependency-free spam heuristics. Returns a reason or null. */
export function detectSpam(fields: { name: string; subject: string; message: string }): string | null {
  const all = `${fields.subject}\n${fields.message}`;
  const urls = all.match(URL_PATTERN)?.length ?? 0;
  if (urls >= 3) return "Too many links in your message.";
  if (/(.)\1{24,}/.test(all)) return "Your message looks like spam.";
  if (URL_PATTERN.test(fields.name)) return "Please enter a real name.";
  return null;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
