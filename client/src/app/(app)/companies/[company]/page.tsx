import type { Metadata } from "next";
import { CompanyDetail } from "@/features/companies/components/company-detail";

export const metadata: Metadata = { title: "Company Prep" };

export default async function CompanyPage({ params }: { params: Promise<{ company: string }> }) {
  const { company } = await params;
  return <CompanyDetail slug={company} />;
}

