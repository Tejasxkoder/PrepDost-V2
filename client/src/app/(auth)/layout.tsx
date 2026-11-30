import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden px-4 py-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(64rem_44rem_at_50%_46%,rgba(var(--accent-rgb),0.24),transparent_68%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(26rem_16rem_at_50%_7%,rgba(var(--accent-rgb),0.18),transparent_70%)]"
      />
      <div className="relative z-10 flex w-full justify-center">{children}</div>
    </main>
  );
}
