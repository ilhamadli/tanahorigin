export const siteConfig = {
  name: "Tanah Origin Indonesia",
  shortName: "Tanah Origin",
  legalEntity: process.env.NEXT_PUBLIC_LEGAL_ENTITY || "PT Tanah Origin Indonesia",
  tagline: "From Indonesian soil to your port",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://tanahorigin.id",
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || "baguscahya@gmail.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6289631523152",
  whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || "+62 896-3152-3152",
  officeLocation: process.env.NEXT_PUBLIC_OFFICE_LOCATION || "Jakarta, Indonesia (WIB / UTC+7)",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
  plausibleDomain: process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || "",
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "",
  profilePdfPath: "/docs/Tanah-Origin-Company-Profile-v1.pdf",
  profilePdfSize: "2.1 MB",
} as const;

export function hasConfiguredWhatsApp(): boolean {
  const digits = siteConfig.whatsappNumber.replace(/[^\d]/g, "");
  return digits.length >= 10 && !digits.endsWith("0000000");
}

export function getWhatsAppUrl(prefillMessage?: string): string {
  const cleanNumber = siteConfig.whatsappNumber.replace(/[^\d]/g, "") || "6289631523152";
  const query = prefillMessage ? `?text=${encodeURIComponent(prefillMessage)}` : "";
  return `https://wa.me/${cleanNumber}${query}`;
}
