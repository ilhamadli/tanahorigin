"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Paperclip,
  ShieldCheck,
  X,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { TurnstileWidget } from "./TurnstileWidget";
import { trackEvent } from "@/lib/analytics";
import { getWhatsAppUrl, hasConfiguredWhatsApp, siteConfig } from "@/lib/site-config";

const DRAFT_KEY = "tanah_origin_rfq_draft_v1";
const VALID_CATEGORIES = new Set([
  "Agricultural Commodities",
  "Agro-Industrial By-products",
  "Biomass Energy",
  "Multiple",
]);

interface RfqDraft {
  fullName: string;
  companyName: string;
  corporateEmail: string;
  phone: string;
  country: string;
  commodityCategory: string;
  specifications: string;
  estimatedVolume: string;
  volumeUnit: string;
  destinationPort: string;
  incoterms: string;
  deliveryTimeline: string;
}

const emptyDraft: RfqDraft = {
  fullName: "",
  companyName: "",
  corporateEmail: "",
  phone: "",
  country: "",
  commodityCategory: "Agricultural Commodities",
  specifications: "",
  estimatedVolume: "",
  volumeUnit: "MT",
  destinationPort: "",
  incoterms: "",
  deliveryTimeline: "",
};

export function RfqForm() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [draft, setDraft] = useState<RfqDraft>(emptyDraft);
  const [selectedSlug, setSelectedSlug] = useState<string>("");
  const [turnstileToken, setTurnstileToken] = useState<string>("");
  const [turnstileResetKey, setTurnstileResetKey] = useState<number>(0);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const waReady = hasConfiguredWhatsApp();

  // Restore saved draft & apply URL query params
  useEffect(() => {
    let initial = { ...emptyDraft };
    try {
      const raw = window.sessionStorage.getItem(DRAFT_KEY);
      if (raw) {
        initial = { ...initial, ...(JSON.parse(raw) as Partial<RfqDraft>) };
      }
    } catch {
      // Ignore storage errors
    }

    const paramCat = searchParams.get("category");
    if (paramCat && VALID_CATEGORIES.has(paramCat)) {
      initial.commodityCategory = paramCat;
    }

    const paramSlug = searchParams.get("commodity") || "";
    if (paramSlug) {
      setSelectedSlug(paramSlug);
      const matched = t.commodities.items.find((c) => c.slug === paramSlug);
      if (matched) {
        initial.commodityCategory = matched.categoryValue;
        if (!initial.specifications) {
          initial.specifications = `${matched.name} (${t.commodities.hsLabel} ${matched.hsCode}) — `;
        }
      }
    }

    setDraft(initial);
  }, [searchParams, t.commodities.hsLabel, t.commodities.items]);

  const updateField = <K extends keyof RfqDraft>(key: K, value: RfqDraft[K]) => {
    setDraft((prev) => {
      const next = { ...prev, [key]: value };
      try {
        window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const activeCommodity = t.commodities.items.find((c) => c.slug === selectedSlug);

  const applyPreset = (preset: string) => {
    const base = draft.specifications.trim();
    const next = base ? `${base}\n• ${preset}` : preset;
    updateField("specifications", next);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    const file = e.target.files?.[0];
    if (!file) {
      setFileName("");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFileError(t.rfq.fileTooLarge);
      setFileName("");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }
    setFileName(file.name);
  };

  const clearFile = () => {
    setFileName("");
    setFileError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    if (siteConfig.turnstileSiteKey && !turnstileToken) {
      setErrorMsg(t.rfq.turnstileWait);
      return;
    }

    if (fileError) {
      setErrorMsg(fileError);
      return;
    }

    setSubmitting(true);

    try {
      const form = e.currentTarget;
      const formData = new FormData(form);
      if (turnstileToken) {
        formData.set("turnstileToken", turnstileToken);
      }

      const res = await fetch("/api/rfq", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json()) as { ok?: boolean; error?: string; referenceId?: string };

      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || t.rfq.genericError);
        setTurnstileResetKey((k) => k + 1);
        setSubmitting(false);
        return;
      }

      trackEvent("rfq_submit", { category: draft.commodityCategory });
      setSubmittedRef(data.referenceId || "TO-RFQ");
      try {
        window.sessionStorage.removeItem(DRAFT_KEY);
      } catch {
        // Ignore storage errors
      }
      setDraft(emptyDraft);
      setSelectedSlug("");
      clearFile();
      setTurnstileResetKey((k) => k + 1);
      form.reset();
    } catch {
      setErrorMsg(t.rfq.networkError);
      setTurnstileResetKey((k) => k + 1);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-[#F8F5F0] py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A3816] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.rfq.backHome}</span>
          </Link>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0D1E31] tracking-[-0.025em]">
            {t.rfq.title}
          </h1>
          <p className="text-sm sm:text-base text-[#4B5A68] leading-relaxed max-w-[66ch]">
            {t.rfq.subtitle}
          </p>
        </div>

        {/* Export Desk Assurance Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#EDE8E0] border border-[#D6CFC4] rounded-[4px] p-4 text-xs text-[#132233]">
          <div className="flex items-start gap-2">
            <Clock className="w-4 h-4 text-[#9A3816] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{t.rfq.assuranceSla}</span>
          </div>
          <div className="flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-[#9A3816] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{t.rfq.assuranceConf}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span>{t.rfq.assuranceDirect}</span>
            <div className="flex flex-wrap gap-3 font-semibold text-[#9A3816]">
              <a href={`mailto:${siteConfig.email}`} className="underline">
                {siteConfig.email}
              </a>
              {waReady && (
                <a
                  href={getWhatsAppUrl(t.contact.whatsappPrefill)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>

        {submittedRef ? (
          <div className="bg-[#FFFFFF] rounded-[4px] border border-[#2F6F4E]/40 p-8 space-y-4">
            <div className="flex items-center gap-3 text-[#2F6F4E]">
              <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true" />
              <div>
                <h2 className="font-display font-bold text-xl text-[#0D1E31]">
                  {t.rfq.successTitle}
                </h2>
                <div className="text-xs font-medium text-[#4B5A68] tabular-nums">Ref: {submittedRef}</div>
              </div>
            </div>
            <p className="text-sm text-[#4B5A68] leading-relaxed">{t.rfq.successBody}</p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="px-5 py-2.5 rounded-[4px] bg-[#0D1E31] text-white text-xs font-semibold hover:opacity-90 transition"
              >
                {t.rfq.submitAnother}
              </button>
              <Link
                href="/"
                className="px-5 py-2.5 rounded-[4px] border border-[#D6CFC4] text-[#132233] text-xs font-semibold hover:bg-[#F6F4F0] transition"
              >
                {t.rfq.backHome}
              </Link>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-[#FFFFFF] rounded-lg border border-[#E6E0D7] p-6 sm:p-8 space-y-8"
          >
            {errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3.5 rounded-[4px] bg-[#F8F5F0] border border-[#C24D22] text-xs text-[#0D1E31]"
              >
                <AlertCircle className="w-4 h-4 text-[#C24D22] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Section 1: Contact Information */}
            <div className="space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0D1E31] border-b border-[#EDE8E0] pb-2">
                {t.rfq.sectionContact}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="form-field">
                  <label htmlFor="rfq-fullName" className="block text-xs font-semibold text-[#132233] mb-1">
                    {t.rfq.fullName} *
                  </label>
                  <input
                    id="rfq-fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    value={draft.fullName}
                    onChange={(e) => updateField("fullName", e.target.value)}
                    placeholder="Sarah Jenkins"
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] text-sm"
                  />
                  <div id="rfq-fullName-err" className="field-error">
                    {t.rfq.fullNameErr}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="rfq-companyName" className="block text-xs font-semibold text-[#132233] mb-1">
                    {t.rfq.companyName} *
                  </label>
                  <input
                    id="rfq-companyName"
                    name="companyName"
                    type="text"
                    required
                    autoComplete="organization"
                    value={draft.companyName}
                    onChange={(e) => updateField("companyName", e.target.value)}
                    placeholder="Nordics Spice GmbH"
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] text-sm"
                  />
                  <div id="rfq-companyName-err" className="field-error">
                    {t.rfq.companyNameErr}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="rfq-email" className="block text-xs font-semibold text-[#132233] mb-1">
                    {t.rfq.corporateEmail} *
                  </label>
                  <input
                    id="rfq-email"
                    name="corporateEmail"
                    type="email"
                    required
                    autoComplete="email"
                    value={draft.corporateEmail}
                    onChange={(e) => updateField("corporateEmail", e.target.value)}
                    placeholder="procurement@company.com"
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] text-sm"
                  />
                  <div id="rfq-email-err" className="field-error">
                    {t.rfq.corporateEmailErr}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="rfq-phone" className="block text-xs font-semibold text-[#132233] mb-1">
                    {t.rfq.phone} *
                  </label>
                  <input
                    id="rfq-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={draft.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="+49 170 0000000"
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] text-sm"
                  />
                  <div id="rfq-phone-err" className="field-error">
                    {t.rfq.phoneErr}
                  </div>
                </div>

                <div className="form-field sm:col-span-2">
                  <label htmlFor="rfq-country" className="block text-xs font-semibold text-[#132233] mb-1">
                    {t.rfq.country} *
                  </label>
                  <input
                    id="rfq-country"
                    name="country"
                    type="text"
                    required
                    autoComplete="country-name"
                    value={draft.country}
                    onChange={(e) => updateField("country", e.target.value)}
                    placeholder="Germany"
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] text-sm"
                  />
                  <div id="rfq-country-err" className="field-error">
                    {t.rfq.countryErr}
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Core Requirement Details */}
            <div className="space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0D1E31] border-b border-[#EDE8E0] pb-2">
                {t.rfq.sectionReq}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="form-field sm:col-span-2">
                  <label htmlFor="rfq-category" className="block text-xs font-semibold text-[#132233] mb-1">
                    {t.rfq.category} *
                  </label>
                  <select
                    id="rfq-category"
                    name="commodityCategory"
                    required
                    value={draft.commodityCategory}
                    onChange={(e) => updateField("commodityCategory", e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] text-sm"
                  >
                    {t.rfq.categories.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Contextual Spec Preset Helper (Fixes Memory Bridge F13) */}
                {activeCommodity && (
                  <div className="sm:col-span-2 p-3.5 rounded-[4px] bg-[#F6F4F0] border border-[#D6CFC4] space-y-2">
                    <div className="text-xs font-semibold text-[#0D1E31]">
                      {activeCommodity.name} · {t.rfq.presetLabel}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeCommodity.rfqSpecPresets.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => applyPreset(preset)}
                          className="px-2.5 py-1.5 rounded-[4px] bg-white border border-[#D6CFC4] hover:border-[#B8461E] text-xs text-[#132233] transition-colors"
                        >
                          + {preset}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="form-field sm:col-span-2">
                  <label htmlFor="rfq-specs" className="block text-xs font-semibold text-[#132233] mb-1">
                    {t.rfq.specs} *
                  </label>
                  <textarea
                    id="rfq-specs"
                    name="specifications"
                    required
                    rows={3}
                    value={draft.specifications}
                    onChange={(e) => updateField("specifications", e.target.value)}
                    placeholder={t.rfq.specsPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] text-sm"
                  />
                  <div id="rfq-specs-err" className="field-error">
                    {t.rfq.specsErr}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="rfq-volume" className="block text-xs font-semibold text-[#132233] mb-1">
                    {t.rfq.volume} *
                  </label>
                  <input
                    id="rfq-volume"
                    name="estimatedVolume"
                    type="number"
                    min="1"
                    step="any"
                    inputMode="decimal"
                    required
                    value={draft.estimatedVolume}
                    onChange={(e) => updateField("estimatedVolume", e.target.value)}
                    placeholder={t.rfq.volumePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] text-sm tabular-nums"
                  />
                  <div id="rfq-volume-err" className="field-error">
                    {t.rfq.volumeErr}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="rfq-unit" className="block text-xs font-semibold text-[#132233] mb-1">
                    {t.rfq.unit} *
                  </label>
                  <select
                    id="rfq-unit"
                    name="volumeUnit"
                    required
                    value={draft.volumeUnit}
                    onChange={(e) => updateField("volumeUnit", e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] text-sm"
                  >
                    {t.rfq.units.map((u) => (
                      <option key={u.value} value={u.value}>
                        {u.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field sm:col-span-2">
                  <label htmlFor="rfq-port" className="block text-xs font-semibold text-[#132233] mb-1">
                    {t.rfq.destinationPort} *
                  </label>
                  <input
                    id="rfq-port"
                    name="destinationPort"
                    type="text"
                    required
                    value={draft.destinationPort}
                    onChange={(e) => updateField("destinationPort", e.target.value)}
                    placeholder={t.rfq.destinationPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] text-sm"
                  />
                  <div id="rfq-port-err" className="field-error">
                    {t.rfq.destinationErr}
                  </div>
                </div>
              </div>

              {/* Progressive Disclosure for Optional Logistics & Spec Attachment */}
              <details className="border border-[#D6CFC4] rounded-[4px] bg-[#F6F4F0]/60 p-4 group">
                <summary className="cursor-pointer list-none flex items-center justify-between text-xs font-semibold text-[#0D1E31]">
                  <span>{t.rfq.optionalToggle}</span>
                  <ChevronDown
                    className="w-4 h-4 text-[#4B5A68] group-open:rotate-180 transition-transform"
                    aria-hidden="true"
                  />
                </summary>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 mt-4 border-t border-[#D6CFC4] text-sm">
                  <div className="form-field">
                    <label htmlFor="rfq-incoterms" className="block text-xs font-semibold text-[#132233] mb-1">
                      {t.rfq.incoterms}
                    </label>
                    <select
                      id="rfq-incoterms"
                      name="incoterms"
                      value={draft.incoterms}
                      onChange={(e) => updateField("incoterms", e.target.value)}
                      aria-describedby="rfq-incoterms-help"
                      className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] text-sm"
                    >
                      <option value="">{t.rfq.incotermsPlaceholder}</option>
                      <option value="FOB">FOB — Free on Board</option>
                      <option value="CIF">CIF — Cost, Insurance & Freight</option>
                      <option value="CFR">CFR — Cost & Freight</option>
                      <option value="Franco">Franco — Local Delivered</option>
                    </select>
                    <p id="rfq-incoterms-help" className="text-[11px] text-[#4B5A68] mt-1">
                      {t.rfq.incotermsHelp}
                    </p>
                  </div>

                  <div className="form-field">
                    <label htmlFor="rfq-timeline" className="block text-xs font-semibold text-[#132233] mb-1">
                      {t.rfq.timeline}
                    </label>
                    <select
                      id="rfq-timeline"
                      name="deliveryTimeline"
                      value={draft.deliveryTimeline}
                      onChange={(e) => updateField("deliveryTimeline", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] text-sm"
                    >
                      <option value="">{t.rfq.timelinePlaceholder}</option>
                      {t.rfq.timelines.map((tl) => (
                        <option key={tl.value} value={tl.value}>
                          {tl.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2 space-y-1.5">
                    <span className="block text-xs font-semibold text-[#132233]">
                      {t.rfq.attachment}
                    </span>
                    <div className="flex items-center gap-2">
                      <label
                        htmlFor="rfq-attachment"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3.5 rounded-[4px] border border-dashed border-[#6E4429]/50 bg-[#FFFFFF] hover:bg-[#F6F4F0] cursor-pointer text-xs text-[#4B5A68] focus-within:ring-2 focus-within:ring-[#B8461E] transition"
                      >
                        <Paperclip className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="truncate">{fileName || t.rfq.chooseFile}</span>
                        <input
                          ref={fileInputRef}
                          id="rfq-attachment"
                          name="attachment"
                          type="file"
                          accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                          className="sr-only"
                          onChange={handleFileChange}
                        />
                      </label>
                      {fileName && (
                        <button
                          type="button"
                          onClick={clearFile}
                          aria-label={t.rfq.removeFile}
                          className="min-h-[44px] px-3 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] hover:bg-[#F8F5F0] text-xs font-semibold text-[#132233] inline-flex items-center gap-1"
                        >
                          <X className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.rfq.removeFile}</span>
                        </button>
                      )}
                    </div>
                    {fileError && (
                      <p role="alert" className="text-xs text-red-700">
                        {fileError}
                      </p>
                    )}
                  </div>
                </div>
              </details>
            </div>

            {/* Consent, Turnstile & Submit */}
            <div className="space-y-4 pt-4 border-t border-[#EDE8E0]">
              <label className="flex items-start gap-2.5 text-xs text-[#4B5A68] cursor-pointer">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  className="mt-0.5 accent-[#B8461E] w-4 h-4 shrink-0"
                />
                <span>
                  {t.rfq.consentPrefix}{" "}
                  <Link
                    href="/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#9A3816] font-semibold underline inline-flex items-center gap-0.5"
                  >
                    {t.rfq.privacyLink}
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </Link>{" "}
                  {t.rfq.consentAnd}{" "}
                  <Link
                    href="/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#9A3816] font-semibold underline inline-flex items-center gap-0.5"
                  >
                    {t.rfq.termsLink}
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </Link>{" "}
                  <span className="sr-only">{t.rfq.opensNewTab}</span>
                </span>
              </label>

              <TurnstileWidget onVerify={setTurnstileToken} resetKey={turnstileResetKey} />

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-8 py-3.5 rounded-md bg-[#C24D22] hover:bg-[#A63E18] text-white text-sm font-semibold disabled:opacity-60 transition-colors"
              >
                {submitting ? t.rfq.submitting : t.rfq.submit}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
