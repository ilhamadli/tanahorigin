import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Tanah Origin Indonesia RFQ and supplier registration inquiries.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-[#F8F5F0] py-14 sm:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2">
          <Link href="/" className="text-xs font-semibold text-[#C24D22] hover:underline">
            ← Back to home
          </Link>
          <h1 className="text-3xl font-extrabold text-[#0D1E31] tracking-tight">Privacy Policy</h1>
          <p className="text-xs text-slate-500">Effective Date: December 2026</p>
        </div>

        <div className="bg-white rounded-lg border border-[#E6E0D7] p-6 sm:p-8 space-y-6 text-sm text-[#4B5A68] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display font-bold text-lg text-[#0D1E31]">1. Information We Collect</h2>
            <p>
              When you submit a Request for Quotation (RFQ) or Supplier Registration form on{" "}
              {siteConfig.name}, we collect business contact details (full name, company name,
              corporate email, WhatsApp/phone number, country/location), commodity requirements,
              production capacity details, and any specification documents you voluntarily attach.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-lg text-[#0D1E31]">2. How We Use Your Information</h2>
            <p>
              We use submitted information strictly to evaluate sourcing inquiries, prepare formal
              commodity quotations, verify local supply partners, and communicate regarding export
              specifications and logistics. We do not sell or rent your business contact data to
              third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-lg text-[#0D1E31]">3. Data Retention & Security</h2>
            <p>
              Inquiry records and uploaded specification files are stored securely for commercial
              correspondence and regulatory compliance. To request deletion or correction of your
              inquiry data, contact{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-[#C24D22] underline">
                {siteConfig.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
