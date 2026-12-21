import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  checkRateLimit,
  escapeHtml,
  sendTransactionalEmail,
  validateAttachment,
  verifyTurnstileToken,
} from "@/lib/mailer";

const supplierSchema = z.object({
  businessName: z.string().trim().min(2, "Business name is required").max(160),
  location: z.string().trim().min(2, "Location / nearest port is required").max(160),
  legalStatus: z.string().trim().min(2).max(60),
  commodityCategory: z.string().trim().min(2).max(120),
  monthlyCapacity: z.string().trim().min(2, "Monthly capacity is required").max(120),
  certifications: z.string().trim().max(300).optional().default(""),
  picName: z.string().trim().min(2, "PIC name is required").max(120),
  picPhone: z.string().trim().min(5, "PIC WhatsApp / phone is required").max(50),
  picEmail: z.string().trim().email("Valid PIC email is required").max(160),
});

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  const limit = checkRateLimit(`supplier:${ip}`, 5, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: `Too many requests. Please try again in ${limit.retryAfterSeconds}s.` },
      { status: 429 }
    );
  }

  try {
    const formData = await request.formData();
    const token = formData.get("turnstileToken")?.toString() || null;

    const turnstileOk = await verifyTurnstileToken(token, ip);
    if (!turnstileOk) {
      return NextResponse.json(
        { ok: false, error: "Anti-spam verification failed. Please retry." },
        { status: 400 }
      );
    }

    const parsed = supplierSchema.safeParse({
      businessName: formData.get("businessName")?.toString() || "",
      location: formData.get("location")?.toString() || "",
      legalStatus: formData.get("legalStatus")?.toString() || "",
      commodityCategory: formData.get("commodityCategory")?.toString() || "",
      monthlyCapacity: formData.get("monthlyCapacity")?.toString() || "",
      certifications: formData.get("certifications")?.toString() || "",
      picName: formData.get("picName")?.toString() || "",
      picPhone: formData.get("picPhone")?.toString() || "",
      picEmail: formData.get("picEmail")?.toString() || "",
    });

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "Invalid supplier form fields." },
        { status: 400 }
      );
    }

    const file = formData.get("attachment") as File | null;
    const attachmentCheck = await validateAttachment(file);
    if (!attachmentCheck.ok) {
      return NextResponse.json({ ok: false, error: attachmentCheck.error }, { status: 400 });
    }

    const data = parsed.data;
    const referenceId = `TO-SUP-${Date.now().toString(36).toUpperCase()}`;
    const recipient =
      process.env.RFQ_RECIPIENT_EMAIL ||
      process.env.NEXT_PUBLIC_COMPANY_EMAIL ||
      "sourcing@tanahorigin.com";

    const textBody = [
      `Reference: ${referenceId}`,
      `Business / Cooperative: ${data.businessName} (${data.legalStatus})`,
      `Location / Nearest Port: ${data.location}`,
      `Commodity Category: ${data.commodityCategory}`,
      `Monthly Supply Capacity: ${data.monthlyCapacity}`,
      `Certifications / COA: ${data.certifications || "Not specified"}`,
      `PIC: ${data.picName} | WhatsApp: ${data.picPhone} | Email: ${data.picEmail}`,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #0D1E31; max-width: 640px;">
        <h2>New Supplier Registration — ${escapeHtml(referenceId)}</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 6px 0; color: #586570;">Business Name</td><td><strong>${escapeHtml(data.businessName)}</strong> (${escapeHtml(data.legalStatus)})</td></tr>
          <tr><td style="padding: 6px 0; color: #586570;">Location / Port</td><td>${escapeHtml(data.location)}</td></tr>
          <tr><td style="padding: 6px 0; color: #586570;">Commodity</td><td>${escapeHtml(data.commodityCategory)}</td></tr>
          <tr><td style="padding: 6px 0; color: #586570;">Monthly Capacity</td><td>${escapeHtml(data.monthlyCapacity)}</td></tr>
          <tr><td style="padding: 6px 0; color: #586570;">Certifications / COA</td><td>${escapeHtml(data.certifications || "Not specified")}</td></tr>
          <tr><td style="padding: 6px 0; color: #586570;">PIC</td><td>${escapeHtml(data.picName)} · ${escapeHtml(data.picPhone)} · ${escapeHtml(data.picEmail)}</td></tr>
        </table>
      </div>
    `;

    await sendTransactionalEmail({
      to: recipient,
      replyTo: data.picEmail,
      subject: `[Supplier ${referenceId}] ${data.businessName} — ${data.commodityCategory}`,
      text: textBody,
      html: htmlBody,
      attachments: attachmentCheck.attachment ? [attachmentCheck.attachment] : undefined,
    });

    return NextResponse.json({ ok: true, referenceId });
  } catch (err) {
    console.error("[Supplier API Error]", err);
    return NextResponse.json(
      { ok: false, error: "Server error processing supplier registration." },
      { status: 500 }
    );
  }
}
