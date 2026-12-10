import type { ReactNode } from "react";
import type { UnderIcon } from "../content";

interface IconProps {
  size?: number;
  strokeWidth?: number;
  className?: string;
}

function Svg({
  size = 18,
  strokeWidth = 2,
  className,
  children,
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function ArrowRight({ size = 18, strokeWidth = 2.2, className }: IconProps) {
  return (
    <Svg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  );
}

export function SunIcon({ className }: { className?: string }) {
  return (
    <Svg strokeWidth={1.6} className={className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </Svg>
  );
}

export function MoonIcon({ className }: { className?: string }) {
  return (
    <Svg strokeWidth={1.6} className={className}>
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
    </Svg>
  );
}

export function MenuIcon() {
  return (
    <Svg strokeWidth={1.8}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Svg>
  );
}

export function ReplayIcon() {
  return (
    <Svg size={12} strokeWidth={2.4}>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </Svg>
  );
}

export function PlayIcon() {
  return (
    <Svg size={13} strokeWidth={2.2}>
      <polygon points="6 4 20 12 6 20 6 4" />
    </Svg>
  );
}

export function ChevronDown() {
  return (
    <Svg size={14} strokeWidth={2.2}>
      <path d="M6 9l6 6 6-6" />
    </Svg>
  );
}

export function UnderHoodIcon({ name }: { name: UnderIcon }) {
  return (
    <Svg size={20} strokeWidth={1.8}>
      {name === "shield" && <path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z" />}
      {name === "codes" && (
        <>
          <path d="M4 4h16v16H4z" />
          <path d="M9 9h6M9 12h6M9 15h4" />
        </>
      )}
      {name === "check" && (
        <>
          <path d="M9 12l2 2 4-4" />
          <path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0z" />
        </>
      )}
      {name === "box" && (
        <path d="M4 12v-2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2M4 12v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4M8 16h.01M16 16h.01" />
      )}
    </Svg>
  );
}
