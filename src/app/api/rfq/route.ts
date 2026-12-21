import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  checkRateLimit,
  escapeHtml,
  sendTransactionalEmail,
  validateAttachment,
  verifyTurnstileToken,
} from "@/lib/mailer";

const rfqSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  companyName: z.string().trim().min(2, "Company name is required").max(160),
  corporateEmail: z.string().trim().email("Valid corporate email is required").max(160),
  phone: z.string().trim().min(5, "Phone / WhatsApp is required").max(50),
  country: z.string().trim().min(2, "Country is required").max(100),
  commodityCategory: z.string().trim().min(2).max(100),
  specifications: z.string().trim().min(5, "Specifications are required").max(3000),
  estimatedVolume: z.string().trim().min(1, "Estimated volume is required").max(120),
  volumeUnit: z.enum(["MT", "Kg", "Liter", "Container"]),
  destinationPort: z.string().trim().min(2, "Destination port is required").max(160),
  incoterms: z.string().trim().max(40).optional().default(""),
  deliveryTimeline: z.string().trim().max(60).optional().default(""),
});

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  const limit = checkRateLimit(`rfq:${ip}`, 5, 15 * 60 * 1000);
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

    const parsed = rfqSchema.safeParse({
      fullName: formData.get("fullName")?.toString() || "",
      companyName: formData.get("companyName")?.toString() || "",
      corporateEmail: formData.get("corporateEmail")?.toString() || "",
      phone: formData.get("phone")?.toString() || "",
      country: formData.get("country")?.toString() || "",
      commodityCategory: formData.get("commodityCategory")?.toString() || "",
      specifications: formData.get("specifications")?.toString() || "",
      estimatedVolume: formData.get("estimatedVolume")?.toString() || "",
      volumeUnit: formData.get("volumeUnit")?.toString() || "MT",
      destinationPort: formData.get("destinationPort")?.toString() || "",
      incoterms: formData.get("incoterms")?.toString() || "",
      deliveryTimeline: formData.get("deliveryTimeline")?.toString() || "",
    });

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "Invalid RFQ fields." },
        { status: 400 }
      );
    }

    const file = formData.get("attachment") as File | null;
    const attachmentCheck = await validateAttachment(file);
    if (!attachmentCheck.ok) {
      return NextResponse.json({ ok: false, error: attachmentCheck.error }, { status: 400 });
    }

    const data = parsed.data;
    const referenceId = `TO-RFQ-${Date.now().toString(36).toUpperCase()}`;
    const recipient =
      process.env.RFQ_RECIPIENT_EMAIL ||
      process.env.NEXT_PUBLIC_COMPANY_EMAIL ||
      "sourcing@tanahorigin.com";

    const summaryLines = [
      `Reference: ${referenceId}`,
      `Buyer: ${data.fullName} (${data.companyName}, ${data.country})`,
      `Email: ${data.corporateEmail}`,
      `WhatsApp/Phone: ${data.phone}`,
      `Category: ${data.commodityCategory}`,
      `Estimated Volume: ${data.estimatedVolume} ${data.volumeUnit}`,
      `Destination Port: ${data.destinationPort}`,
      `Incoterms: ${data.incoterms || "Not specified"}`,
      `Timeline: ${data.deliveryTimeline || "Not specified"}`,
      `Specifications:\n${data.specifications}`,
    ].join("\n");

    const htmlSummary = `
      <div style="font-family: Arial, sans-serif; color: #0D1E31; max-width: 640px;">
        <h2 style="margin-bottom: 4px;">New Buyer RFQ — ${escapeHtml(referenceId)}</h2>
        <p style="color: #586570; font-size: 13px; margin-top: 0;">Tanah Origin Indonesia Sourcing Desk</p>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-top: 16px;">
          <tr><td style="padding: 6px 0; color: #586570;">Buyer</td><td style="padding: 6px 0;"><strong>${escapeHtml(data.fullName)}</strong> — ${escapeHtml(data.companyName)} (${escapeHtml(data.country)})</td></tr>
          <tr><td style="padding: 6px 0; color: #586570;">Email</td><td style="padding: 6px 0;">${escapeHtml(data.corporateEmail)}</td></tr>
          <tr><td style="padding: 6px 0; color: #586570;">WhatsApp / Phone</td><td style="padding: 6px 0;">${escapeHtml(data.phone)}</td></tr>
          <tr><td style="padding: 6px 0; color: #586570;">Category</td><td style="padding: 6px 0;">${escapeHtml(data.commodityCategory)}</td></tr>
          <tr><td style="padding: 6px 0; color: #586570;">Volume</td><td style="padding: 6px 0;">${escapeHtml(data.estimatedVolume)} ${escapeHtml(data.volumeUnit)}</td></tr>
          <tr><td style="padding: 6px 0; color: #586570;">Destination Port</td><td style="padding: 6px 0;">${escapeHtml(data.destinationPort)}</td></tr>
          <tr><td style="padding: 6px 0; color: #586570;">Incoterms</td><td style="padding: 6px 0;">${escapeHtml(data.incoterms || "Not specified")}</td></tr>
          <tr><td style="padding: 6px 0; color: #586570;">Timeline</td><td style="padding: 6px 0;">${escapeHtml(data.deliveryTimeline || "Not specified")}</td></tr>
        </table>
        <div style="margin-top: 16px; padding: 12px; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 6px;">
          <strong>Specifications:</strong>
          <p style="white-space: pre-wrap; margin: 6px 0 0;">${escapeHtml(data.specifications)}</p>
        </div>
      </div>
    `;

    // 1. Internal notification to Tanah Origin sourcing desk
    await sendTransactionalEmail({
      to: recipient,
      replyTo: data.corporateEmail,
      subject: `[RFQ ${referenceId}] ${data.commodityCategory} — ${data.companyName}`,
      text: summaryLines,
      html: htmlSummary,
      attachments: attachmentCheck.attachment ? [attachmentCheck.attachment] : undefined,
    });

    // 2. Automated summary copy to the submitter
    await sendTransactionalEmail({
      to: data.corporateEmail,
      replyTo: recipient,
      subject: `Tanah Origin Indonesia — RFQ Received (${referenceId})`,
      text: `Thank you for contacting Tanah Origin Indonesia. We have received your sourcing inquiry and will respond shortly.\n\n${summaryLines}`,
      html: `<p>Thank you for contacting <strong>Tanah Origin Indonesia</strong>. We have received your sourcing inquiry and our export desk will follow up shortly.</p>${htmlSummary}`,
    });

    return NextResponse.json({ ok: true, referenceId });
  } catch (err) {
    console.error("[RFQ API Error]", err);
    return NextResponse.json(
      { ok: false, error: "Server error processing RFQ inquiry." },
      { status: 500 }
    );
  }
}
