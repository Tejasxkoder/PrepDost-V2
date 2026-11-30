import type { Metadata } from "next";
import { AuthScreen } from "@/features/auth/components/auth-screen";
import { getGoogleClientId } from "@/server/google";

export const metadata: Metadata = { title: "Sign up" };
// the Google client ID comes from the runtime environment, so the page must not be frozen at build time
export const dynamic = "force-dynamic";

export default function SignupPage() {
  return <AuthScreen initialMode="signup" googleClientId={getGoogleClientId()} />;
}
