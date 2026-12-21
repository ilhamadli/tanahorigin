"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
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
import { siteConfig } from "@/lib/site-config";

const DRAFT_KEY = "tanah_origin_supplier_draft_v1";

interface SupplierDraft {
  businessName: string;
  location: string;
  legalStatus: string;
  commodityCategory: string;
  monthlyCapacity: string;
  certifications: string;
  picName: string;
  picPhone: string;
  picEmail: string;
}

const emptyDraft: SupplierDraft = {
  businessName: "",
  location: "",
  legalStatus: "PT",
  commodityCategory: "Agricultural Commodities (Vanilla / Natural Rubber)",
  monthlyCapacity: "",
  certifications: "",
  picName: "",
  picPhone: "",
  picEmail: "",
};

export function SupplierForm() {
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [draft, setDraft] = useState<SupplierDraft>(emptyDraft);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(DRAFT_KEY);
      if (raw) {
        setDraft({ ...emptyDraft, ...(JSON.parse(raw) as Partial<SupplierDraft>) });
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const updateField = <K extends keyof SupplierDraft>(key: K, value: SupplierDraft[K]) => {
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    const file = e.target.files?.[0];
    if (!file) {
      setFileName("");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFileError(t.supplier.fileTooLarge);
      setFileName("");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }
    setFileName(file.name);
  };

  const clearFile = () => {
    setFileName("");
    setFileError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    if (siteConfig.turnstileSiteKey && !turnstileToken) {
      setErrorMsg(t.supplier.turnstileWait);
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

      const res = await fetch("/api/supplier", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json()) as { ok?: boolean; error?: string; referenceId?: string };

      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || t.supplier.genericError);
        setTurnstileResetKey((k) => k + 1);
        setSubmitting(false);
        return;
      }

      trackEvent("supplier_registration_submit", { category: draft.commodityCategory });
      setSubmittedRef(data.referenceId || "TO-SUP");
      try {
        window.sessionStorage.removeItem(DRAFT_KEY);
      } catch {
        // Ignore storage errors
      }
      setDraft(emptyDraft);
      clearFile();
      setTurnstileResetKey((k) => k + 1);
      form.reset();
    } catch {
      setErrorMsg(t.supplier.networkError);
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
            <span>{t.supplier.backHome}</span>
          </Link>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0D1E31] tracking-[-0.025em]">
            {t.supplier.title}
          </h1>
          <p className="text-sm sm:text-base text-[#4B5A68] leading-relaxed max-w-[66ch]">
            {t.supplier.subtitle}
          </p>
        </div>

        {/* Supplier Onboarding Assurance */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#EDE8E0] border border-[#D6CFC4] rounded-[4px] p-4 text-xs text-[#132233]">
          <div className="flex items-start gap-2">
            <Clock className="w-4 h-4 text-[#9A3816] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{t.supplier.assuranceSla}</span>
          </div>
          <div className="flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-[#9A3816] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{t.supplier.assuranceConf}</span>
          </div>
        </div>

        {submittedRef ? (
          <div className="bg-[#FFFFFF] rounded-[4px] border border-[#2F6F4E]/40 p-8 space-y-4">
            <div className="flex items-center gap-3 text-[#2F6F4E]">
              <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true" />
              <div>
                <h2 className="font-display font-bold text-xl text-[#0D1E31]">
                  {t.supplier.successTitle}
                </h2>
                <div className="text-xs font-medium text-[#4B5A68] tabular-nums">Ref: {submittedRef}</div>
              </div>
            </div>
            <p className="text-sm text-[#4B5A68] leading-relaxed">{t.supplier.successBody}</p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="px-5 py-2.5 rounded-[4px] bg-[#0D1E31] text-white text-xs font-semibold hover:opacity-90 transition"
              >
                {t.supplier.submitAnother}
              </button>
              <Link
                href="/"
                className="px-5 py-2.5 rounded-[4px] border border-[#D6CFC4] text-[#132233] text-xs font-semibold hover:bg-[#F6F4F0] transition"
              >
                {t.supplier.backHome}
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

            {/* Section 1: Producer & Legal Profile */}
            <div className="space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0D1E31] border-b border-[#EDE8E0] pb-2">
                {t.supplier.sectionBusiness}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="form-field sm:col-span-2">
                  <label htmlFor="sup-name" className="block text-xs font-semibold text-[#132233] mb-1">
                    {t.supplier.businessName} *
                  </label>
                  <input
                    id="sup-name"
                    name="businessName"
                    type="text"
                    required
                    autoComplete="organization"
                    value={draft.businessName}
                    onChange={(e) => updateField("businessName", e.target.value)}
                    placeholder="CV Sumber Alam Nusantara"
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] text-sm"
                  />
                  <div className="field-error">{t.supplier.businessNameErr}</div>
                </div>

                <div className="form-field">
                  <label htmlFor="sup-location" className="block text-xs font-semibold text-[#132233] mb-1">
                    {t.supplier.location} *
                  </label>
                  <input
                    id="sup-location"
                    name="location"
                    type="text"
                    required
                    value={draft.location}
                    onChange={(e) => updateField("location", e.target.value)}
                    placeholder={t.supplier.locationPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] text-sm"
                  />
                  <div className="field-error">{t.supplier.locationErr}</div>
                </div>

                <div className="form-field">
                  <label htmlFor="sup-legal" className="block text-xs font-semibold text-[#132233] mb-1">
                    {t.supplier.legalStatus} *
                  </label>
                  <select
                    id="sup-legal"
                    name="legalStatus"
                    required
                    value={draft.legalStatus}
                    onChange={(e) => updateField("legalStatus", e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] text-sm"
                  >
                    {t.supplier.legalStatuses.map((st) => (
                      <option key={st.value} value={st.value}>
                        {st.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Section 2: Supply Capacity & PIC Contact */}
            <div className="space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0D1E31] border-b border-[#EDE8E0] pb-2">
                {t.supplier.sectionCapacity}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="form-field">
                  <label htmlFor="sup-category" className="block text-xs font-semibold text-[#132233] mb-1">
                    {t.supplier.category} *
                  </label>
                  <select
                    id="sup-category"
                    name="commodityCategory"
                    required
                    value={draft.commodityCategory}
                    onChange={(e) => updateField("commodityCategory", e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] text-sm"
                  >
                    {t.supplier.categories.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="sup-capacity" className="block text-xs font-semibold text-[#132233] mb-1">
                    {t.supplier.monthlyCapacity} *
                  </label>
                  <input
                    id="sup-capacity"
                    name="monthlyCapacity"
                    type="text"
                    required
                    value={draft.monthlyCapacity}
                    onChange={(e) => updateField("monthlyCapacity", e.target.value)}
                    placeholder={t.supplier.capacityPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] text-sm"
                  />
                  <div className="field-error">{t.supplier.capacityErr}</div>
                </div>

                <div className="form-field sm:col-span-2">
                  <label htmlFor="sup-picName" className="block text-xs font-semibold text-[#132233] mb-1">
                    {t.supplier.picName} *
                  </label>
                  <input
                    id="sup-picName"
                    name="picName"
                    type="text"
                    required
                    autoComplete="name"
                    value={draft.picName}
                    onChange={(e) => updateField("picName", e.target.value)}
                    placeholder={t.supplier.picNamePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] text-sm"
                  />
                  <div className="field-error">{t.supplier.picNameErr}</div>
                </div>

                <div className="form-field">
                  <label htmlFor="sup-picPhone" className="block text-xs font-semibold text-[#132233] mb-1">
                    {t.supplier.picPhone} *
                  </label>
                  <input
                    id="sup-picPhone"
                    name="picPhone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={draft.picPhone}
                    onChange={(e) => updateField("picPhone", e.target.value)}
                    placeholder={t.supplier.picPhonePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] text-sm"
                  />
                  <div className="field-error">{t.supplier.picPhoneErr}</div>
                </div>

                <div className="form-field">
                  <label htmlFor="sup-picEmail" className="block text-xs font-semibold text-[#132233] mb-1">
                    {t.supplier.picEmail} *
                  </label>
                  <input
                    id="sup-picEmail"
                    name="picEmail"
                    type="email"
                    required
                    autoComplete="email"
                    value={draft.picEmail}
                    onChange={(e) => updateField("picEmail", e.target.value)}
                    placeholder={t.supplier.picEmailPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] text-sm"
                  />
                  <div className="field-error">{t.supplier.picEmailErr}</div>
                </div>
              </div>

              {/* Optional Certifications & Product Sheet */}
              <details className="border border-[#D6CFC4] rounded-[4px] bg-[#F6F4F0]/60 p-4 group">
                <summary className="cursor-pointer list-none flex items-center justify-between text-xs font-semibold text-[#0D1E31]">
                  <span>{t.supplier.optionalToggle}</span>
                  <ChevronDown
                    className="w-4 h-4 text-[#4B5A68] group-open:rotate-180 transition-transform"
                    aria-hidden="true"
                  />
                </summary>

                <div className="space-y-4 pt-4 mt-4 border-t border-[#D6CFC4] text-sm">
                  <div className="form-field">
                    <label htmlFor="sup-certs" className="block text-xs font-semibold text-[#132233] mb-1">
                      {t.supplier.certifications}
                    </label>
                    <input
                      id="sup-certs"
                      name="certifications"
                      type="text"
                      value={draft.certifications}
                      onChange={(e) => updateField("certifications", e.target.value)}
                      placeholder={t.supplier.certificationsPlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-xs font-semibold text-[#132233]">
                      {t.supplier.attachment}
                    </span>
                    <div className="flex items-center gap-2">
                      <label
                        htmlFor="sup-attachment"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3.5 rounded-[4px] border border-dashed border-[#6E4429]/50 bg-[#FFFFFF] hover:bg-[#F6F4F0] cursor-pointer text-xs text-[#4B5A68] focus-within:ring-2 focus-within:ring-[#B8461E] transition"
                      >
                        <Paperclip className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="truncate">{fileName || t.supplier.chooseFile}</span>
                        <input
                          ref={fileInputRef}
                          id="sup-attachment"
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
                          aria-label={t.supplier.removeFile}
                          className="min-h-[44px] px-3 rounded-[4px] border border-[#D6CFC4] bg-[#FFFFFF] hover:bg-[#F8F5F0] text-xs font-semibold text-[#132233] inline-flex items-center gap-1"
                        >
                          <X className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.supplier.removeFile}</span>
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
                  {t.supplier.consentPrefix}{" "}
                  <Link
                    href="/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#9A3816] font-semibold underline inline-flex items-center gap-0.5"
                  >
                    {t.supplier.privacyLink}
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </Link>{" "}
                  <span className="sr-only">{t.supplier.opensNewTab}</span>
                </span>
              </label>

              <TurnstileWidget onVerify={setTurnstileToken} resetKey={turnstileResetKey} />

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-8 py-3.5 rounded-md bg-[#C24D22] hover:bg-[#A63E18] text-white text-sm font-semibold disabled:opacity-60 transition-colors"
              >
                {submitting ? t.supplier.submitting : t.supplier.submit}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
