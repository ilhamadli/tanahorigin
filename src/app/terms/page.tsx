import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Inquiry Terms",
  description: "Commercial inquiry and quotation terms for Tanah Origin Indonesia.",
};

export default function TermsPage() {
  return (
    <div className="bg-[#F8F5F0] py-14 sm:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2">
          <Link href="/" className="text-xs font-semibold text-[#C24D22] hover:underline">
            ← Back to home
          </Link>
          <h1 className="text-3xl font-extrabold text-[#0D1E31] tracking-tight">Inquiry Terms</h1>
          <p className="text-xs text-slate-500">Effective Date: December 2026</p>
        </div>

        <div className="bg-white rounded-lg border border-[#E6E0D7] p-6 sm:p-8 space-y-6 text-sm text-[#4B5A68] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display font-bold text-lg text-[#0D1E31]">1. Non-Binding Inquiries</h2>
            <p>
              Submitting an RFQ or Supplier Registration form on this website initiates commercial
              evaluation and does not constitute a binding purchase order, sales contract, or
              guaranteed supply allocation.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-lg text-[#0D1E31]">2. Dynamic Commodity Pricing & Specs</h2>
            <p>
              Commodity pricing, Incoterms (FOB, CIF, CFR, Franco), lead times, and batch
              specifications are dynamic and subject to formal written quotation and confirmed
              producer verification per lot.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-lg text-[#0D1E31]">3. Contact</h2>
            <p>
              For formal contract or compliance inquiries, reach our trade desk at{" "}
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
