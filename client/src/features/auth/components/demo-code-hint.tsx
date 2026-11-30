import { env } from "@/config/env";
import { MOCK_OTP_CODE } from "@/mocks/auth.mock";

export function DemoCodeHint() {
  if (!env.NEXT_PUBLIC_USE_MOCKS) return null;
  return (
    <p className="mt-4 rounded-sm border border-border-soft bg-surface-strong p-2.5 text-center font-mono text-[11px] text-fg-muted">
      demo code: {MOCK_OTP_CODE}
    </p>
  );
}
