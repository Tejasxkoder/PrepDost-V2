import type { Metadata } from "next";
import { AuthScreen } from "@/features/auth/components/auth-screen";
import { getGoogleClientId } from "@/server/google";

export const metadata: Metadata = { title: "Log in" };
// the Google client ID comes from the runtime environment, so the page must not be frozen at build time
export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  return <AuthScreen initialMode="login" next={next} googleClientId={getGoogleClientId()} />;
}
