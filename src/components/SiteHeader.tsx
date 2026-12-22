"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { useLanguage } from "./LanguageProvider";

export function SiteHeader() {
  const { locale, setLocale, t } = useLanguage();
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);

  const isHome = pathname === "/";
  const isRfqPage = pathname === "/rfq";
  const isSupplierPage = pathname === "/supplier-registration";

  // Deep navy over the Hero on Home; transitions to warm stone/bone canvas on scroll or inner pages
  const overHero = isHome && !scrolled && !drawerOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const closeDrawer = (restoreFocus = false) => {
    setDrawerOpen(false);
    if (restoreFocus) toggleBtnRef.current?.focus();
  };

  const navItems = [
    { href: "/#commodities", label: t.nav.commodities, active: false },
    { href: "/#origin-map", label: t.nav.originMap, active: false },
    { href: "/#process", label: t.nav.process, active: false },
    { href: "/supplier-registration", label: t.nav.forSuppliers, active: isSupplierPage },
  ];

  return (
    <header
      className={`${
        isHome ? "fixed top-0 left-0 right-0" : "sticky top-0"
      } z-40 transition-colors duration-200 ${
        overHero
          ? "bg-[var(--surface-navy)] border-b border-[var(--rule-dark)] text-[var(--ink-on-dark)]"
          : "bg-[var(--surface-canvas)] border-b border-[var(--rule-light)] text-[var(--ink-primary)]"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0">
          <Logo variant={overHero ? "reversed" : "primary"} />
        </Link>

        {/* Desktop Nav — 4 plain links */}
        <nav
          className={`hidden md:flex items-center gap-8 text-sm font-medium ${
            overHero ? "text-[var(--ink-on-dark)]/90" : "text-[var(--ink-primary)]"
          }`}
          aria-label="Primary"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={`transition-colors ${
                item.active
                  ? "text-[var(--accent)] underline underline-offset-4"
                  : overHero
                    ? "hover:text-[var(--accent-on-dark)]"
                    : "hover:text-[var(--accent)]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions — Minimal EN / ID text toggle + sharp 2px RFQ button */}
        <div className="hidden md:flex items-center gap-5 shrink-0">
          <div
            className="inline-flex items-center gap-1.5 font-data text-xs tracking-[0.06em]"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              aria-label={t.nav.switchToEn}
              className={`cursor-pointer transition-colors ${
                locale === "en"
                  ? overHero
                    ? "text-[var(--ink-on-dark)] underline underline-offset-4"
                    : "text-[var(--ink-primary)] underline underline-offset-4"
                  : overHero
                    ? "text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              }`}
            >
              EN
            </button>
            <span
              className={overHero ? "text-[var(--ink-on-dark-muted)]/50" : "text-[var(--rule-light)]"}
              aria-hidden="true"
            >
              /
            </span>
            <button
              type="button"
              onClick={() => setLocale("id")}
              aria-pressed={locale === "id"}
              aria-label={t.nav.switchToId}
              className={`cursor-pointer transition-colors ${
                locale === "id"
                  ? overHero
                    ? "text-[var(--ink-on-dark)] underline underline-offset-4"
                    : "text-[var(--ink-primary)] underline underline-offset-4"
                  : overHero
                    ? "text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              }`}
            >
              ID
            </button>
          </div>

          {!isRfqPage && (
            <Link
              href="/rfq"
              className="px-4 py-2 rounded-[2px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium transition-colors shadow-none"
            >
              {t.nav.requestQuote}
            </Link>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-3">
          <div
            className="inline-flex items-center gap-1.5 font-data text-xs tracking-[0.06em]"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              aria-label={t.nav.switchToEn}
              className={`min-h-[40px] px-1 transition-colors ${
                locale === "en"
                  ? overHero
                    ? "text-[var(--ink-on-dark)] underline underline-offset-4"
                    : "text-[var(--ink-primary)] underline underline-offset-4"
                  : overHero
                    ? "text-[var(--ink-on-dark-muted)]"
                    : "text-[var(--ink-muted)]"
              }`}
            >
              EN
            </button>
            <span
              className={overHero ? "text-[var(--ink-on-dark-muted)]/50" : "text-[var(--rule-light)]"}
              aria-hidden="true"
            >
              /
            </span>
            <button
              type="button"
              onClick={() => setLocale("id")}
              aria-pressed={locale === "id"}
              aria-label={t.nav.switchToId}
              className={`min-h-[40px] px-1 transition-colors ${
                locale === "id"
                  ? overHero
                    ? "text-[var(--ink-on-dark)] underline underline-offset-4"
                    : "text-[var(--ink-primary)] underline underline-offset-4"
                  : overHero
                    ? "text-[var(--ink-on-dark-muted)]"
                    : "text-[var(--ink-muted)]"
              }`}
            >
              ID
            </button>
          </div>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            className={`min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-[2px] border transition-colors ${
              overHero
                ? "border-[var(--rule-dark)] text-[var(--ink-on-dark)] hover:bg-[var(--surface-navy-deep)]"
                : "border-[var(--rule-light)] text-[var(--ink-primary)] hover:bg-[var(--surface-paper)]"
            }`}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? t.nav.close : t.nav.menu}
          >
            {drawerOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <>
          <div
            className="fixed inset-0 top-16 z-30 bg-[#081320]/45 md:hidden"
            onClick={() => closeDrawer(true)}
            aria-hidden="true"
          />
          <div className="relative z-40 md:hidden bg-[var(--surface-canvas)] border-b border-[var(--rule-light)] px-4 py-5 space-y-4 text-[var(--ink-primary)]">
            <nav className="flex flex-col" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={item.active ? "page" : undefined}
                  onClick={() => closeDrawer(false)}
                  className={`py-3 border-b border-[var(--rule-light)] text-sm font-medium ${
                    item.active ? "text-[var(--accent)]" : "text-[var(--ink-primary)]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            {!isRfqPage && (
              <Link
                href="/rfq"
                onClick={() => closeDrawer(false)}
                className="block w-full py-3 rounded-[2px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium text-center transition-colors shadow-none"
              >
                {t.nav.requestQuote}
              </Link>
            )}
          </div>
        </>
      )}
    </header>
  );
}
