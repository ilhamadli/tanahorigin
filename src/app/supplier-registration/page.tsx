import type { Metadata } from "next";
import { SupplierForm } from "@/components/SupplierForm";

export const metadata: Metadata = {
  title: "Supplier Registration",
  description:
    "Register as a verified Indonesian commodity producer, cooperative, processor, or mill with Tanah Origin Indonesia.",
};

export default function SupplierRegistrationPage() {
  return <SupplierForm />;
}
