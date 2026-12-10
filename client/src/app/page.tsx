import type { Metadata } from "next";
import { SEO } from "@/features/landing/content";
import { LandingPage } from "@/features/landing/components/landing-page";

export const metadata: Metadata = {
  title: { absolute: SEO.title },
  description: SEO.description,
  openGraph: {
    title: SEO.title,
    description: SEO.ogDescription,
    type: "website",
  },
};

/** `/` is the public landing page. The proxy sends logged-in users on to the dashboard. */
export default function RootPage() {
  return <LandingPage />;
}
