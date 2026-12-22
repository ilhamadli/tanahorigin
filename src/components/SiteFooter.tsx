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
    <footer className="bg-[var(--surface-navy-deep)] text-[var(--ink-on-dark-muted)] border-t border-[var(--rule-dark)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <Logo variant="reversed" />
          <p className="text-xs text-[var(--ink-on-dark-muted)]">{t.footer.tagline}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
          <a
            href={`mailto:${siteConfig.email}`}
            className="hover:text-[var(--ink-on-dark)] transition-colors underline underline-offset-4"
          >
            {siteConfig.email}
          </a>
          {waReady && (
            <a
              href={getWhatsAppUrl(t.contact.whatsappPrefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink-on-dark)] transition-colors underline underline-offset-4"
            >
              {t.footer.whatsappPrefix} {siteConfig.whatsappDisplay}
            </a>
          )}
          <Link
            href="/privacy"
            className="hover:text-[var(--ink-on-dark)] transition-colors underline underline-offset-4"
          >
            {t.footer.privacy}
          </Link>
          <Link
            href="/terms"
            className="hover:text-[var(--ink-on-dark)] transition-colors underline underline-offset-4"
          >
            {t.footer.terms}
          </Link>
          <span className="font-data text-[11px] text-[var(--ink-on-dark-muted)]/80">
            © {new Date().getFullYear()} {siteConfig.legalEntity}
          </span>
        </div>
      </div>
    </footer>
  );
}
