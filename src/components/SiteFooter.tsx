"use client";

import React from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { useLanguage } from "./LanguageProvider";
import { getWhatsAppUrl, hasConfiguredWhatsApp, siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  const { t } = useLanguage();
  const waReady = hasConfiguredWhatsApp();

  return (
    <footer className="bg-[#081320] text-[#9FB4CA] border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <Logo variant="reversed" />
          <p className="text-xs text-[#B6C7D9]">{t.footer.tagline}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
          <a href={`mailto:${siteConfig.email}`} className="hover:text-white transition-colors underline">
            {siteConfig.email}
          </a>
          {waReady && (
            <a
              href={getWhatsAppUrl(t.contact.whatsappPrefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors underline"
            >
              {t.footer.whatsappPrefix} {siteConfig.whatsappDisplay}
            </a>
          )}
          <Link href="/privacy" className="hover:text-white transition-colors underline">
            {t.footer.privacy}
          </Link>
          <Link href="/terms" className="hover:text-white transition-colors underline">
            {t.footer.terms}
          </Link>
          <span className="text-[#9FB4CA]/80">
            © {new Date().getFullYear()} {siteConfig.legalEntity}
          </span>
        </div>
      </div>
    </footer>
  );
}
