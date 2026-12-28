"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Download, Mail, MessageSquare } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { IndonesiaCorridorMap } from "@/components/IndonesiaCorridorMap";
import { getWhatsAppUrl, hasConfiguredWhatsApp, siteConfig } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

export function HomePageClient() {
  const { t } = useLanguage();
  const [activeCommodityIdx, setActiveCommodityIdx] = useState(0);
  const [activeNodeIdx, setActiveNodeIdx] = useState(1); // Tanjung Priok default
  const [downloadedFrom, setDownloadedFrom] = useState<string | null>(null);

  const waReady = hasConfiguredWhatsApp();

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
      {/* 1. FULL-BLEED ORIGIN VIDEO HERO (DARK ANCHOR) */}
      <section className="relative min-h-[100svh] flex flex-col justify-between bg-[var(--surface-navy-deep)] text-[var(--ink-on-dark)] overflow-hidden pt-16">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero-video-poster.jpg"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center motion-reduce:hidden"
        >
          <source src="/vids/hero-origin.mp4" type="video/mp4" />
        </video>
        <Image
          src="/images/hero-video-poster.jpg"
          alt={t.hero.heroImageAlt}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="hidden motion-reduce:block object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[rgba(8,19,32,0.72)] via-[rgba(8,19,32,0.5)] via-55% to-transparent to-75% md:hidden"
          aria-hidden="true"
        />
        <div
          className="hidden md:block absolute inset-0 hero-scrim"
          aria-hidden="true"
        />

        {/* Editorial Hero Content */}
        <div className="relative z-10 flex-1 flex items-center max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 w-full">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="font-display font-medium tracking-[-0.025em] text-[var(--ink-on-dark)] leading-[1.06] text-4xl sm:text-[56px] lg:text-[64px]">
                {t.hero.headline}
              </h1>
              <p className="text-base sm:text-lg text-[var(--ink-on-dark)]/85 leading-relaxed max-w-[52ch]">
                {t.hero.subheadline}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/rfq"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[2px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium transition-colors shadow-none"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <a
                  href={siteConfig.profilePdfPath}
                  download="Tanah-Origin-Company-Profile-v1.pdf"
                  onClick={() => handleProfileDownload("hero")}
                  className="inline-grid place-items-center px-6 py-3.5 rounded-[2px] bg-[var(--surface-navy-deep)] hover:bg-[var(--surface-navy)] border border-[var(--rule-dark)] text-[var(--ink-on-dark)] text-sm font-medium transition-colors shadow-none"
                >
                  <span
                    aria-hidden={downloadedFrom === "hero"}
                    className={`col-start-1 row-start-1 inline-flex items-center gap-2 ${
                      downloadedFrom === "hero" ? "invisible" : "visible"
                    }`}
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {t.hero.ctaSecondary} ·{" "}
                      <span className="font-data">{siteConfig.profilePdfSize}</span>
                    </span>
                  </span>
                  <span
                    aria-hidden={downloadedFrom !== "hero"}
                    className={`col-start-1 row-start-1 inline-flex items-center gap-2 ${
                      downloadedFrom === "hero" ? "visible" : "invisible"
                    }`}
                  >
                    <Check className="w-4 h-4 text-[var(--accent-on-dark)]" aria-hidden="true" />
                    <span>{t.hero.downloadingHint}</span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column IBM Plex Mono Bottom Telemetry Strip */}
        <div className="relative z-10 bg-[var(--surface-navy-deep)] border-t border-[var(--rule-dark)]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 font-data text-[11px] uppercase tracking-[0.08em] text-[var(--ink-on-dark-muted)]">
            {t.hero.strip.map((item) => (
              <div
                key={item}
                className="md:border-l md:first:border-l-0 md:border-[var(--rule-dark)] md:pl-4 md:first:pl-0"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. TRADE MANIFESTO (WARM STONE/BONE · EDITORIAL STATEMENT + DOCUMENTARY STRIP) */}
      <section
        id="about"
        className="bg-[var(--surface-canvas)] py-16 sm:py-24 border-t border-[var(--rule-light)]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Row 1: 8-col single-ink Newsreader headline + 4-col baseline-aligned body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-baseline">
            <div className="lg:col-span-8">
              <h2 className="font-display font-medium tracking-[-0.025em] text-[var(--ink-primary)] leading-[1.1] text-3xl sm:text-5xl">
                {t.manifesto.headline}
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                {t.manifesto.body}
              </p>
            </div>
          </div>

          {/* Row 2: Full-width 21:9 unrounded documentary frame + 1px bottom caption bar */}
          <figure className="space-y-0">
            <div className="relative aspect-[21/9] w-full rounded-none border border-[var(--rule-light)] bg-[var(--surface-paper)] overflow-hidden">
              <Image
                src="/images/qc-origin-inspection.jpg"
                alt={t.manifesto.imageAlt}
                fill
                sizes="(max-width: 1280px) 100vw, 1152px"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="py-3 border-b border-[var(--rule-light)] font-data text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
              {t.manifesto.caption}
            </figcaption>
          </figure>

          {/* Row 3: 3-column proof ledger separated by 1px vertical rules (zero cards) */}
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-[var(--rule-light)] md:divide-x md:divide-[var(--rule-light)] divide-y md:divide-y-0 divide-[var(--rule-light)]">
            {t.manifesto.proofs.map((proof) => (
              <div
                key={proof.title}
                className="py-6 md:py-7 md:px-6 md:first:pl-0 md:last:pr-0 space-y-2"
              >
                <h3 className="font-display font-medium text-xl text-[var(--ink-primary)]">
                  {proof.title}
                </h3>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">{proof.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. COMMODITIES DOSSIER (CRISP PAPER · SINGLE-ROW UNDERLINE TABS + BORDERLESS SPLIT) */}
      <section
        id="commodities"
        className="bg-[var(--surface-paper)] py-16 sm:py-24 border-t border-[var(--rule-light)]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="font-display font-medium tracking-[-0.025em] text-[var(--ink-primary)] text-3xl sm:text-4xl leading-[1.12]">
              {t.commodities.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
              {t.commodities.subtitle}
            </p>
          </div>

          {/* Single-Row Underline Tabs (Scrollable on mobile, zero orphan wrapping, no vertical scrollbar) */}
          <div className="border-b border-[var(--rule-light)] overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div
              className="flex flex-nowrap items-center gap-6 sm:gap-8 min-w-max"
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
                    className={`py-3.5 text-sm font-medium whitespace-nowrap transition-colors border-b-2 cursor-pointer ${
                      selected
                        ? "border-[var(--accent)] text-[var(--ink-primary)]"
                        : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--rule-light)]"
                    }`}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sliding Commodity Dossier Track (Both image & specs slide horizontally, zero height jump) */}
          <div className="overflow-hidden border-b border-[var(--rule-light)]" role="tabpanel">
            <div
              className="flex items-stretch transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none will-change-transform"
              style={{ transform: `translate3d(-${activeCommodityIdx * 100}%, 0, 0)` }}
            >
              {t.commodities.items.map((item, idx) => {
                const isActive = idx === activeCommodityIdx;
                return (
                  <div
                    key={item.slug}
                    aria-hidden={!isActive}
                    className="w-full shrink-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-2 pb-10 items-stretch"
                  >
                    <div className="lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:h-full w-full rounded-none bg-[var(--surface-canvas)] overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        loading="eager"
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover"
                      />
                    </div>

                    <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3 pb-3 border-b border-[var(--rule-light)] font-data text-[11px] uppercase tracking-[0.08em]">
                          <span className="text-[var(--accent)] font-medium">
                            {item.divisionLabel}
                          </span>
                          <span className="text-[var(--ink-muted)]">
                            {t.commodities.hsLabel} {item.hsCode}
                          </span>
                        </div>

                        <h3 className="font-display font-medium tracking-[-0.02em] text-2xl sm:text-3xl text-[var(--ink-primary)] leading-[1.15]">
                          {item.name}
                        </h3>

                        <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                          {item.summary}
                        </p>

                        <dl className="divide-y divide-[var(--rule-light)] border-t border-b border-[var(--rule-light)]">
                          {item.specs.map((spec) => (
                            <div
                              key={spec.label}
                              className="py-3 grid grid-cols-12 gap-3 items-baseline"
                            >
                              <dt className="col-span-4 font-data text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                                {spec.label}
                              </dt>
                              <dd className="col-span-8 font-data text-xs sm:text-[13px] text-[var(--ink-primary)]">
                                {spec.value}
                              </dd>
                            </div>
                          ))}
                          <div className="py-3 grid grid-cols-12 gap-3 items-baseline">
                            <dt className="col-span-4 font-data text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                              {t.commodities.docsLabel}
                            </dt>
                            <dd className="col-span-8 font-data text-xs sm:text-[13px] text-[var(--ink-primary)]">
                              {item.docs}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <div className="pt-1">
                        <Link
                          href={`/rfq?commodity=${encodeURIComponent(item.slug)}&category=${encodeURIComponent(item.categoryValue)}`}
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => handleCommodityInquire(item.slug)}
                          className="inline-flex items-center justify-between gap-3 w-full sm:w-auto sm:min-w-[290px] px-6 py-3 rounded-[2px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium transition-colors shadow-none"
                        >
                          <span>
                            {t.commodities.inquirePrefix} {item.tabLabel}
                          </span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. ORIGIN & EXPORT CORRIDORS (WARM STONE/BONE · NATURAL EARTH TOPOJSON MAP) */}
      <section
        id="origin-map"
        className="bg-[var(--surface-canvas)] py-16 sm:py-24 border-t border-[var(--rule-light)]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="font-display font-medium tracking-[-0.025em] text-[var(--ink-primary)] text-3xl sm:text-4xl leading-[1.12]">
              {t.originMap.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
              {t.originMap.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left 7 cols: Real Natural Earth 1:50m Indonesia TopoJSON + d3-geo Map */}
            <div className="lg:col-span-7">
              <IndonesiaCorridorMap
                nodes={t.originMap.nodes}
                activeIndex={activeNodeIdx}
                onSelect={setActiveNodeIdx}
                ariaLabel={t.originMap.title}
              />
            </div>

            {/* Right 5 cols: Hairline-Ruled Sliding Corridor Readout Panel (Zero height jump across all ports) */}
            <div className="lg:col-span-5 lg:border-l lg:border-[var(--rule-light)] lg:pl-8 flex flex-col justify-between space-y-5">
              <div className="overflow-hidden" role="tabpanel">
                <div
                  className="flex items-stretch transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none will-change-transform"
                  style={{ transform: `translate3d(-${activeNodeIdx * 100}%, 0, 0)` }}
                >
                  {t.originMap.nodes.map((node, idx) => {
                    const isActive = idx === activeNodeIdx;
                    return (
                      <div
                        key={node.id}
                        aria-hidden={!isActive}
                        className="w-full shrink-0 space-y-5"
                      >
                        <div className="flex items-center justify-between gap-3 pb-3 border-b border-[var(--rule-light)] font-data text-[11px] uppercase tracking-[0.08em]">
                          <span className="text-[var(--accent)] font-medium">{node.unLocode}</span>
                          <span className="text-[var(--ink-muted)]">{node.role}</span>
                        </div>

                        <h3 className="font-display font-medium tracking-[-0.02em] text-2xl text-[var(--ink-primary)] leading-[1.15]">
                          {node.name}
                        </h3>

                        <dl className="divide-y divide-[var(--rule-light)] border-t border-b border-[var(--rule-light)]">
                          <div className="py-3 grid grid-cols-12 gap-3 items-baseline">
                            <dt className="col-span-4 font-data text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                              {t.originMap.readoutLabels.commodities}
                            </dt>
                            <dd className="col-span-8 text-xs sm:text-[13px] text-[var(--ink-primary)] font-medium">
                              {node.commodities}
                            </dd>
                          </div>
                          <div className="py-3 grid grid-cols-12 gap-3 items-baseline">
                            <dt className="col-span-4 font-data text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                              {t.originMap.readoutLabels.mode}
                            </dt>
                            <dd className="col-span-8 font-data text-xs sm:text-[13px] text-[var(--ink-primary)]">
                              {node.exportMode}
                            </dd>
                          </div>
                        </dl>

                        <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                          {node.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 4-item UN/LOCODE horizontal underline switcher (constant font-medium for 0px width jitter) */}
              <div
                className="pt-2 border-t border-[var(--rule-light)] flex items-center gap-5 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                role="tablist"
                aria-label="Port corridors"
              >
                {t.originMap.nodes.map((n, idx) => {
                  const selected = activeNodeIdx === idx;
                  return (
                    <button
                      key={n.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveNodeIdx(idx)}
                      className={`py-2 font-data text-xs font-medium tracking-[0.06em] whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                        selected
                          ? "border-[var(--accent)] text-[var(--ink-primary)]"
                          : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {n.unLocode}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SHIPMENT PROCESS & COMPLIANCE LEDGER (CRISP PAPER · HORIZONTAL 4-STEP TRACK + SPLIT LEDGER) */}
      <section
        id="process"
        className="bg-[var(--surface-paper)] py-16 sm:py-24 border-t border-[var(--rule-light)]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="font-display font-medium tracking-[-0.025em] text-[var(--ink-primary)] text-3xl sm:text-4xl leading-[1.12]">
              {t.process.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
              {t.process.subtitle}
            </p>
          </div>

          {/* 4-Column Horizontal Process Track (Real chronological sequence, vertical 1px hairlines) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-b border-[var(--rule-light)] lg:divide-x lg:divide-[var(--rule-light)] divide-y lg:divide-y-0 divide-[var(--rule-light)]">
            {t.process.steps.map((step) => (
              <div
                key={step.num}
                className="py-6 lg:py-7 lg:px-6 lg:first:pl-0 lg:last:pr-0 space-y-2.5"
              >
                <div className="font-data text-xs font-medium tracking-[0.08em] text-[var(--accent)]">
                  {step.num}
                </div>
                <h3 className="font-display font-medium text-xl text-[var(--ink-primary)]">
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Documentary Warehouse / Lab QC Frame (16:9 mobile, 21:9 / max-h-420px on lg+) */}
          <figure className="space-y-0">
            <div className="relative aspect-[16/9] lg:aspect-[21/9] lg:max-h-[420px] w-full rounded-none border border-[var(--rule-light)] bg-[var(--surface-canvas)] overflow-hidden">
              <Image
                src="/images/qc-lab-sampling.jpg"
                alt={t.process.imageAlt}
                fill
                sizes="(max-width: 1280px) 100vw, 1152px"
                className="object-cover object-[50%_68%]"
              />
            </div>
            <figcaption className="py-3 border-b border-[var(--rule-light)] font-data text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
              PRE-SHIPMENT QC · BATCH SAMPLING, COA VERIFICATION &amp; CONTAINER SEAL SUPERVISION
            </figcaption>
          </figure>

          {/* Bottom Split: Company Profile PDF Dossier (4 cols) + Export Compliance Ledger (8 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-4 items-start">
            <div className="lg:col-span-4 bg-[var(--surface-canvas)] rounded-none border border-[var(--rule-light)] p-6 space-y-4">
              <div className="font-data text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                DOSSIER · PDF
              </div>
              <h3 className="font-display font-medium text-xl text-[var(--ink-primary)]">
                {t.compliance.deckTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                {t.compliance.deckBody}
              </p>
              <a
                href={siteConfig.profilePdfPath}
                download="Tanah-Origin-Company-Profile-v1.pdf"
                onClick={() => handleProfileDownload("compliance")}
                className="inline-grid place-items-center px-5 py-2.5 rounded-[2px] bg-[var(--surface-navy)] hover:bg-[var(--surface-navy-deep)] text-[var(--ink-on-dark)] text-xs sm:text-sm font-medium transition-colors shadow-none"
              >
                <span
                  aria-hidden={downloadedFrom === "compliance"}
                  className={`col-start-1 row-start-1 inline-flex items-center gap-2 ${
                    downloadedFrom === "compliance" ? "invisible" : "visible"
                  }`}
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {t.compliance.downloadCta}{" "}
                    <span className="font-data">({siteConfig.profilePdfSize})</span>
                  </span>
                </span>
                <span
                  aria-hidden={downloadedFrom !== "compliance"}
                  className={`col-start-1 row-start-1 inline-flex items-center gap-2 ${
                    downloadedFrom === "compliance" ? "visible" : "invisible"
                  }`}
                >
                  <Check className="w-4 h-4 text-[var(--accent-on-dark)]" aria-hidden="true" />
                  <span>{t.hero.downloadingHint}</span>
                </span>
              </a>
            </div>

            <div id="compliance" className="lg:col-span-8 space-y-4 scroll-mt-24">
              <h3 className="font-display font-medium text-2xl text-[var(--ink-primary)]">
                {t.compliance.title}
              </h3>
              <div className="divide-y divide-[var(--rule-light)] border-t border-b border-[var(--rule-light)] text-sm">
                {t.compliance.rows.map((row) => (
                  <div
                    key={row.name}
                    className="py-3.5 flex flex-wrap justify-between gap-2 items-baseline"
                  >
                    <span className="font-medium text-[var(--ink-primary)]">{row.name}</span>
                    <span className="font-data text-xs text-[var(--ink-muted)]">{row.scope}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CLOSING TRADE DESK (UNIFIED DEEP NAVY ANCHOR · ZERO NESTED CARDS) */}
      <section
        id="contact"
        className="bg-[var(--surface-navy-deep)] text-[var(--ink-on-dark)] py-16 sm:py-24 border-t border-[var(--rule-dark)]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display font-medium tracking-[-0.025em] text-[var(--ink-on-dark)] text-3xl sm:text-4xl leading-[1.12]">
              {t.contact.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-on-dark-muted)] leading-relaxed max-w-[54ch]">
              {t.contact.buyerBody}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/rfq"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[2px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium transition-colors shadow-none"
              >
                <span>{t.contact.buyerCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[2px] border border-[var(--rule-dark)] hover:bg-[var(--surface-navy)] text-[var(--ink-on-dark)] text-sm font-medium transition-colors shadow-none"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </a>

              {waReady && (
                <a
                  href={getWhatsAppUrl(t.contact.whatsappPrefill)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[2px] border border-[var(--rule-dark)] hover:bg-[var(--surface-navy)] text-[var(--ink-on-dark)] text-sm font-medium transition-colors shadow-none"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>{t.contact.whatsappCta}</span>
                </a>
              )}
            </div>
            <div className="font-data text-[11px] uppercase tracking-[0.06em] text-[var(--ink-on-dark-muted)] pt-2">
              {siteConfig.legalEntity} · {siteConfig.officeLocation} ({t.contact.hoursLabel})
            </div>
          </div>

          {/* Supplier Desk — Separated by a single 1px hairline (zero nested box) */}
          <div className="lg:col-span-5 pt-8 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[var(--rule-dark)] lg:pl-10 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="font-data text-[11px] uppercase tracking-[0.08em] text-[var(--accent-on-dark)]">
                PRODUCER &amp; MILL ONBOARDING
              </div>
              <h3 className="font-display font-medium text-2xl text-[var(--ink-on-dark)]">
                {t.contact.supplierTitle}
              </h3>
              <p className="text-sm text-[var(--ink-on-dark-muted)] leading-relaxed">
                {t.contact.supplierBody}
              </p>
            </div>
            <div>
              <Link
                href="/supplier-registration"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-on-dark)] hover:underline underline-offset-4"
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
