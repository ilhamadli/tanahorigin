import React, { Suspense } from "react";
import type { Metadata } from "next";
import { RfqForm } from "@/components/RfqForm";

export const metadata: Metadata = {
  title: "Request for Quotation (RFQ)",
  description:
    "Submit your Indonesian commodity sourcing inquiry with specifications, estimated volume, Incoterms, and destination port.",
};

export default function RfqPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-slate-50" />}>
      <RfqForm />
    </Suspense>
  );
}
