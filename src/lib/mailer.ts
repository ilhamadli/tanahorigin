import nodemailer from "nodemailer";

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds?: number;
}

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

/**
 * Simple in-memory rate limiter suitable for single-instance VPS deployments.
 * Allows maxRequests per windowMs per IP + route key.
 */
export function checkRateLimit(
  key: string,
  maxRequests = 5,
  windowMs = 15 * 60 * 1000
): RateLimitResult {
  const now = Date.now();
  const current = rateBuckets.get(key);

  if (!current || now > current.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true };
  }

  if (current.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  return { allowed: true };
}

export async function verifyTurnstileToken(token: string | null, ip?: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    // Turnstile not configured yet (e.g., local dev / staging)
    return true;
  }
  if (!token) {
    return false;
  }

  try {
    const body = new URLSearchParams();
    body.set("secret", secret);
    body.set("response", token);
    if (ip) body.set("remoteip", ip);

    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
    });
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

const ALLOWED_EXTENSIONS = new Set([".pdf", ".docx"]);
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/octet-stream",
]);
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5MB

export async function validateAttachment(file: File | null): Promise<{
  ok: boolean;
  error?: string;
  attachment?: { filename: string; content: Buffer; contentType: string };
}> {
  if (!file || file.size === 0) {
    return { ok: true };
  }

  const lowerName = file.name.toLowerCase();
  const ext = lowerName.slice(lowerName.lastIndexOf("."));

  if (!ALLOWED_EXTENSIONS.has(ext)) {
    return { ok: false, error: "Only PDF and DOCX files are allowed." };
  }

  if (file.type && !ALLOWED_MIME_TYPES.has(file.type)) {
    return { ok: false, error: "Unsupported file MIME type. Please upload PDF or DOCX." };
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    return { ok: false, error: "Attachment exceeds the 5MB maximum file size." };
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const safeFilename = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 120);

  return {
    ok: true,
    attachment: {
      filename: safeFilename,
      content: buffer,
      contentType:
        ext === ".pdf"
          ? "application/pdf"
          : "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    },
  };
}

export interface SendMailInput {
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
  attachments?: Array<{ filename: string; content: Buffer; contentType: string }>;
}

export async function sendTransactionalEmail(input: SendMailInput): Promise<{
  delivered: boolean;
  mode: "smtp" | "console-fallback";
}> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    console.info("[TanahOrigin Mailer - Console Fallback]", {
      to: input.to,
      replyTo: input.replyTo,
      subject: input.subject,
      attachments: input.attachments?.map((a) => `${a.filename} (${a.content.length} bytes)`),
    });
    return { delivered: true, mode: "console-fallback" };
  }

  const transporter = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM || `Tanah Origin Indonesia <${user}>`,
    to: input.to,
    replyTo: input.replyTo,
    subject: input.subject,
    text: input.text,
    html: input.html,
    attachments: input.attachments,
  });

  return { delivered: true, mode: "smtp" };
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
