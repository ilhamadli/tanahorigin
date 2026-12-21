"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Download, Mail, MessageSquare } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { getWhatsAppUrl, hasConfiguredWhatsApp, siteConfig } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

export function HomePageClient() {
  const { t } = useLanguage();
  const [activeCommodityIdx, setActiveCommodityIdx] = useState(0);
  const [activeNodeIdx, setActiveNodeIdx] = useState(1); // Tanjung Priok default
  const [downloadedFrom, setDownloadedFrom] = useState<string | null>(null);

  const waReady = hasConfiguredWhatsApp();
  const activeCommodity = t.commodities.items[activeCommodityIdx] ?? t.commodities.items[0];
  const activeNode = t.originMap.nodes[activeNodeIdx] ?? t.originMap.nodes[1];

  const handleProfileDownload = (location: string) => {
    trackEvent("company_profile_download", { location });
    setDownloadedFrom(location);
    window.setTimeout(() => setDownloadedFrom(null), 3500);
  };

  const handleCommodityInquire = (slug: string) => {
    trackEvent("commodity_inquire_click", { commodity: slug });
  };

  return (
    <div>
      {/* 1. FULL-BLEED CINEMATIC DAWN PORT HERO */}
      <section className="relative min-h-[82vh] sm:min-h-[680px] flex flex-col justify-between bg-[#081320] text-white overflow-hidden pt-20 sm:pt-24">
        <Image
          src="/images/hero-port.jpg"
          alt={t.hero.heroImageAlt}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 hero-scrim" aria-hidden="true" />

        {/* Monumental Hero Content */}
        <div className="relative z-10 flex-1 flex items-center max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-2xl space-y-6">
            <h1 className="font-display font-bold tracking-[-0.03em] text-white leading-[1.04] text-4xl sm:text-6xl lg:text-[64px]">
              {t.hero.headline}
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-[54ch]">
              {t.hero.subheadline}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/rfq"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#C24D22] hover:bg-[#A63E18] text-white text-sm font-semibold transition-colors"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <a
                href={siteConfig.profilePdfPath}
                download="Tanah-Origin-Company-Profile-v1.pdf"
                onClick={() => handleProfileDownload("hero")}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#0D1E31]/85 hover:bg-[#0D1E31] border border-white/30 text-white text-sm font-semibold transition-colors"
              >
                {downloadedFrom === "hero" ? (
                  <>
                    <Check className="w-4 h-4 text-[#E8845C]" aria-hidden="true" />
                    <span>{t.hero.downloadingHint}</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {t.hero.ctaSecondary} · {siteConfig.profilePdfSize}
                    </span>
                  </>
                )}
              </a>
            </div>
          </div>
        </div>

        {/* Solid Bottom Anchor Strip (No glassmorphism, no status dots) */}
        <div className="relative z-10 bg-[#081320] border-t border-white/15">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 text-xs text-[#C8D6E5] font-medium">
            {t.hero.strip.map((item) => (
              <div key={item} className="md:border-l md:first:border-l-0 md:border-white/15 md:pl-4 md:first:pl-0">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. OVERSIZED EDITORIAL MANIFESTO BAND */}
      <section id="about" className="bg-white py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <h2 className="font-display font-bold tracking-[-0.03em] text-[#0D1E31] leading-[1.12] text-3xl sm:text-5xl">
                {t.manifesto.lead}
                <span className="text-[#C24D22]">{t.manifesto.highlight}</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#4B5A68] leading-relaxed">
                {t.manifesto.body}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 pt-10 border-t border-[#E6E2DC]">
            {t.manifesto.proofs.map((proof) => (
              <div key={proof.title} className="space-y-2">
                <h3 className="font-display font-bold text-lg text-[#0D1E31]">{proof.title}</h3>
                <p className="text-sm text-[#4B5A68] leading-relaxed">{proof.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE PRODUCT-LED COMMODITY SHOWCASE */}
      <section id="commodities" className="bg-[#F8F5F0] py-16 sm:py-24 border-t border-[#EAE4DC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-xl space-y-2.5">
              <h2 className="font-display font-bold tracking-[-0.03em] text-[#0D1E31] text-3xl sm:text-4xl">
                {t.commodities.title}
              </h2>
              <p className="text-sm sm:text-base text-[#4B5A68] leading-relaxed">
                {t.commodities.subtitle}
              </p>
            </div>

            {/* Interactive Commodity Tabs */}
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label={t.commodities.title}
            >
              {t.commodities.items.map((item, idx) => {
                const selected = activeCommodityIdx === idx;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCommodityIdx(idx)}
                    className={`px-4 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors ${
                      selected
                        ? "bg-[#0D1E31] text-white"
                        : "bg-white text-[#4B5A68] border border-[#DFD8CE] hover:border-[#0D1E31] hover:text-[#0D1E31]"
                    }`}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Commodity Panel */}
          <div
            role="tabpanel"
            className="bg-white rounded-lg border border-[#E6E0D7] grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:min-h-[440px] bg-[#0D1E31] rounded-t-[7px] lg:rounded-t-none lg:rounded-l-[7px] overflow-hidden">
              <Image
                src={activeCommodity.image}
                alt={activeCommodity.imageAlt}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#C24D22]">
                    {activeCommodity.divisionLabel}
                  </span>
                  <span className="font-medium text-[#4B5A68] bg-[#F8F5F0] px-2.5 py-1 rounded-[4px] border border-[#E6E0D7] tabular-nums">
                    {t.commodities.hsLabel} {activeCommodity.hsCode}
                  </span>
                </div>

                <h3 className="font-display font-bold tracking-[-0.02em] text-2xl sm:text-3xl text-[#0D1E31]">
                  {activeCommodity.name}
                </h3>

                <p className="text-sm text-[#4B5A68] leading-relaxed">{activeCommodity.summary}</p>

                <dl className="divide-y divide-[#EFECE7] border-t border-b border-[#EFECE7] text-xs sm:text-sm">
                  {activeCommodity.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-2.5 grid grid-cols-12 gap-2 items-baseline"
                    >
                      <dt className="col-span-4 font-medium text-[#586570]">{spec.label}</dt>
                      <dd className="col-span-8 text-[#0D1E31] font-medium tabular-nums">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                  <div className="py-2.5 grid grid-cols-12 gap-2 items-baseline">
                    <dt className="col-span-4 font-medium text-[#586570]">
                      {t.commodities.docsLabel}
                    </dt>
                    <dd className="col-span-8 text-[#0D1E31]">{activeCommodity.docs}</dd>
                  </div>
                </dl>
              </div>

              <div className="pt-2">
                <Link
                  href={`/rfq?commodity=${encodeURIComponent(activeCommodity.slug)}&category=${encodeURIComponent(activeCommodity.categoryValue)}`}
                  onClick={() => handleCommodityInquire(activeCommodity.slug)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#C24D22] hover:bg-[#A63E18] text-white text-sm font-semibold transition-colors"
                >
                  <span>
                    {t.commodities.inquirePrefix} {activeCommodity.tabLabel}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE INDONESIAN ARCHIPELAGO ORIGIN & PORT MAP */}
      <section id="origin-map" className="bg-[#0D1E31] text-white py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display font-bold tracking-[-0.03em] text-white text-3xl sm:text-4xl">
              {t.originMap.title}
            </h2>
            <p className="text-sm sm:text-base text-[#B6C7D9] leading-relaxed">
              {t.originMap.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Architectural Indonesia Archipelago SVG */}
            <div className="lg:col-span-8 bg-[#081320] rounded-lg border border-white/10 p-4 sm:p-6">
              <svg
                viewBox="0 0 700 310"
                className="w-full h-auto"
                role="img"
                aria-label={t.originMap.mapAriaLabel}
              >
                <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
                  <line x1="0" y1="75" x2="700" y2="75" />
                  <line x1="0" y1="155" x2="700" y2="155" />
                  <line x1="0" y1="235" x2="700" y2="235" />
                  <line x1="175" y1="0" x2="175" y2="310" />
                  <line x1="350" y1="0" x2="350" y2="310" />
                  <line x1="525" y1="0" x2="525" y2="310" />
                </g>

                <g fill="#19334F" stroke="#2D5075" strokeWidth="1.2">
                  <path d="M90 78 L145 92 L205 170 L228 205 L210 218 L165 175 L110 120 Z" />
                  <path d="M236 220 L340 226 L402 240 L398 254 L315 246 L232 234 Z" />
                  <path d="M305 88 L375 72 L415 110 L400 175 L335 182 L298 145 Z" />
                  <path d="M448 112 L495 106 L486 142 L515 152 L492 175 L465 198 L452 172 L462 146 L442 135 Z" />
                  <path d="M412 244 L452 248 L508 255 L505 264 L410 254 Z" />
                  <path d="M562 145 L645 162 L675 210 L625 225 L575 195 L550 165 Z" />
                </g>

                <g fill="none" strokeDasharray="4 4" strokeWidth="1.5">
                  <path d="M155 120 Q215 175 270 222" stroke="#E8845C" opacity="0.7" />
                  <path d="M270 222 Q310 210 350 235" stroke="#E8845C" opacity="0.7" />
                  <path d="M475 155 Q420 205 350 235" stroke="#E8845C" opacity="0.7" />
                  <path d="M270 222 Q160 270 40 245" stroke="#6D97C2" opacity="0.5" />
                  <path d="M350 235 Q510 265 660 120" stroke="#6D97C2" opacity="0.5" />
                </g>

                {t.originMap.nodes.map((node, idx) => {
                  const active = activeNodeIdx === idx;
                  return (
                    <g
                      key={node.id}
                      className="cursor-pointer"
                      onClick={() => setActiveNodeIdx(idx)}
                    >
                      {active && (
                        /* deslop-ignore-next-line 24 */
                        <circle cx={node.x} cy={node.y} r="13" fill="#E8845C" opacity="0.28" />
                      )}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={active ? 7 : 5}
                        fill={active ? "#C24D22" : "#E8845C"}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <text
                        x={node.x + 12}
                        y={node.y + 4}
                        fill={active ? "#FFFFFF" : "#B6C7D9"}
                        fontSize="12"
                        fontWeight={active ? "700" : "500"}
                      >
                        {node.shortLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Active Corridor Readout */}
            <div className="lg:col-span-4 bg-[#132942] rounded-lg border border-white/10 p-6 sm:p-7 space-y-4">
              <div className="space-y-1">
                <h3 className="font-display font-bold text-xl text-white">{activeNode.name}</h3>
                <div className="text-xs font-medium text-[#E8845C]">{activeNode.role}</div>
              </div>
              <div className="text-xs font-semibold text-white/95 bg-white/10 rounded-[4px] px-3.5 py-2.5">
                {activeNode.commodities}
              </div>
              <p className="text-sm text-[#B6C7D9] leading-relaxed">{activeNode.detail}</p>
              <div className="pt-2 flex flex-wrap gap-2" role="tablist" aria-label="Port corridors">
                {t.originMap.nodes.map((n, idx) => (
                  <button
                    key={n.id}
                    type="button"
                    role="tab"
                    aria-selected={activeNodeIdx === idx}
                    onClick={() => setActiveNodeIdx(idx)}
                    className={`px-3 py-1.5 rounded-[4px] text-xs font-semibold transition-colors ${
                      activeNodeIdx === idx
                        ? "bg-[#C24D22] text-white"
                        : "bg-white/10 text-[#B6C7D9] hover:text-white"
                    }`}
                  >
                    {n.shortLabel}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. STICKY-LEFT / SCROLLING-RIGHT VALUE CHAIN & COMPLIANCE */}
      <section id="process" className="bg-white py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="space-y-3">
              <h2 className="font-display font-bold tracking-[-0.03em] text-[#0D1E31] text-3xl sm:text-4xl leading-tight">
                {t.process.title}
              </h2>
              <p className="text-sm sm:text-base text-[#4B5A68] leading-relaxed">
                {t.process.subtitle}
              </p>
            </div>

            {/* Company Profile PDF Card */}
            <div className="bg-[#F8F5F0] rounded-lg border border-[#E6E0D7] p-6 space-y-3.5">
              <h3 className="font-display font-bold text-lg text-[#0D1E31]">
                {t.compliance.deckTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#4B5A68] leading-relaxed">
                {t.compliance.deckBody}
              </p>
              <a
                href={siteConfig.profilePdfPath}
                download="Tanah-Origin-Company-Profile-v1.pdf"
                onClick={() => handleProfileDownload("compliance")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0D1E31] hover:bg-[#1a3552] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                {downloadedFrom === "compliance" ? (
                  <>
                    <Check className="w-4 h-4 text-[#E8845C]" aria-hidden="true" />
                    <span>{t.hero.downloadingHint}</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {t.compliance.downloadCta} ({siteConfig.profilePdfSize})
                    </span>
                  </>
                )}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-14">
            {/* 4 Value-Chain Checkpoints (real chronological sequence) */}
            <div className="divide-y divide-[#E6E2DC] border-t border-b border-[#E6E2DC]">
              {t.process.steps.map((step) => (
                <div key={step.num} className="py-6 grid grid-cols-12 gap-4 items-baseline">
                  <div className="col-span-2 text-sm font-semibold text-[#C24D22] tabular-nums">
                    {step.num}
                  </div>
                  <div className="col-span-10 space-y-1.5">
                    <h3 className="font-display font-bold text-lg text-[#0D1E31]">{step.title}</h3>
                    <p className="text-sm text-[#4B5A68] leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Export Compliance Ledger */}
            <div id="compliance" className="space-y-4 scroll-mt-24">
              <h3 className="font-display font-bold text-2xl text-[#0D1E31]">
                {t.compliance.title}
              </h3>
              <div className="divide-y divide-[#E6E2DC] border-t border-b border-[#E6E2DC] text-sm">
                {t.compliance.rows.map((row) => (
                  <div
                    key={row.name}
                    className="py-3.5 flex flex-wrap justify-between gap-2 items-baseline"
                  >
                    <span className="font-semibold text-[#0D1E31]">{row.name}</span>
                    <span className="text-xs font-medium text-[#4B5A68]">{row.scope}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FULL-BLEED MARITIME CLOSING BAND + DUAL DESK */}
      <section id="contact" className="bg-[#0D1E31] text-white py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display font-bold tracking-[-0.03em] text-white text-3xl sm:text-4xl">
              {t.contact.title}
            </h2>
            <p className="text-sm sm:text-base text-[#C8D6E5] leading-relaxed max-w-[54ch]">
              {t.contact.buyerBody}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/rfq"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#C24D22] hover:bg-[#A63E18] text-white text-sm font-semibold transition-colors"
              >
                <span>{t.contact.buyerCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-md border border-white/25 hover:bg-white/10 text-white text-sm font-medium transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </a>

              {waReady && (
                <a
                  href={getWhatsAppUrl(t.contact.whatsappPrefill)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-md border border-white/25 hover:bg-white/10 text-white text-sm font-medium transition-colors"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>{t.contact.whatsappCta}</span>
                </a>
              )}
            </div>
            <div className="text-xs text-[#9FB4CA] pt-2">
              {siteConfig.legalEntity} · {siteConfig.officeLocation} ({t.contact.hoursLabel})
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#132942] border border-white/15 rounded-lg p-7 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-2.5">
              <h3 className="font-display font-bold text-xl text-white">
                {t.contact.supplierTitle}
              </h3>
              <p className="text-sm text-[#B6C7D9] leading-relaxed">{t.contact.supplierBody}</p>
            </div>
            <div>
              <Link
                href="/supplier-registration"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#E8845C] hover:underline"
              >
                <span>{t.contact.supplierCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
