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

  // Floating transparent over dark hero on Home when at top; crisp solid white on scroll or inner pages
  const transparent = isHome && !scrolled && !drawerOpen;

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
        transparent
          ? "bg-transparent border-b border-white/10 text-white"
          : "bg-white border-b border-[#E6E0D7] text-[#0D1E31]"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[76px] flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0 rounded">
          <Logo variant={transparent ? "reversed" : "primary"} />
        </Link>

        {/* Desktop Nav */}
        <nav
          className={`hidden md:flex items-center gap-7 text-sm font-medium ${
            transparent ? "text-white/90" : "text-[#0D1E31]"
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
                  ? "text-[#C24D22] font-semibold underline underline-offset-4"
                  : transparent
                  ? "hover:text-[#E8845C]"
                  : "hover:text-[#C24D22]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <div
            className={`inline-flex rounded-md p-0.5 text-xs border ${
              transparent
                ? "bg-[#081320]/50 border-white/20"
                : "bg-[#F8F5F0] border-[#E6E0D7]"
            }`}
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              aria-label={t.nav.switchToEn}
              className={`px-2.5 py-1 rounded-[4px] font-semibold transition ${
                locale === "en"
                  ? transparent
                    ? "bg-white text-[#0D1E31]"
                    : "bg-[#0D1E31] text-white"
                  : transparent
                  ? "text-white/80 hover:text-white"
                  : "text-[#4B5A68] hover:text-[#0D1E31]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("id")}
              aria-pressed={locale === "id"}
              aria-label={t.nav.switchToId}
              className={`px-2.5 py-1 rounded-[4px] font-semibold transition ${
                locale === "id"
                  ? transparent
                    ? "bg-white text-[#0D1E31]"
                    : "bg-[#0D1E31] text-white"
                  : transparent
                  ? "text-white/80 hover:text-white"
                  : "text-[#4B5A68] hover:text-[#0D1E31]"
              }`}
            >
              ID
            </button>
          </div>

          {!isRfqPage && (
            <Link
              href="/rfq"
              className="px-5 py-2.5 rounded-md bg-[#C24D22] hover:bg-[#A63E18] text-white text-sm font-semibold transition-colors"
            >
              {t.nav.requestQuote}
            </Link>
          )}
        </div>

        {/* Mobile Controls (44px touch targets) */}
        <div className="flex md:hidden items-center gap-2">
          <div
            className={`inline-flex rounded-md p-0.5 text-xs border ${
              transparent
                ? "bg-[#081320]/50 border-white/20"
                : "bg-[#F8F5F0] border-[#E6E0D7]"
            }`}
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              aria-label={t.nav.switchToEn}
              className={`min-h-[40px] px-2.5 rounded-[4px] font-semibold transition ${
                locale === "en"
                  ? transparent
                    ? "bg-white text-[#0D1E31]"
                    : "bg-[#0D1E31] text-white"
                  : transparent
                  ? "text-white/80"
                  : "text-[#4B5A68]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("id")}
              aria-pressed={locale === "id"}
              aria-label={t.nav.switchToId}
              className={`min-h-[40px] px-2.5 rounded-[4px] font-semibold transition ${
                locale === "id"
                  ? transparent
                    ? "bg-white text-[#0D1E31]"
                    : "bg-[#0D1E31] text-white"
                  : transparent
                  ? "text-white/80"
                  : "text-[#4B5A68]"
              }`}
            >
              ID
            </button>
          </div>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            className={`min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md ${
              transparent ? "bg-white text-[#0D1E31]" : "bg-[#0D1E31] text-white"
            }`}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? t.nav.close : t.nav.menu}
          >
            {drawerOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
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
          <div className="relative z-40 md:hidden bg-white border-b border-[#E6E0D7] px-4 py-5 space-y-4 text-[#0D1E31]">
            <nav className="flex flex-col" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={item.active ? "page" : undefined}
                  onClick={() => closeDrawer(false)}
                  className={`py-3 border-b border-[#F2EFEA] text-sm font-medium ${
                    item.active ? "text-[#C24D22] font-semibold" : "text-[#0D1E31]"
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
                className="block w-full py-3 rounded-md bg-[#C24D22] hover:bg-[#A63E18] text-white text-sm font-semibold text-center transition-colors"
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
