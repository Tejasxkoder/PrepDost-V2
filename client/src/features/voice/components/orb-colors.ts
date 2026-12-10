import { ACCENTS, type Accent } from "@/lib/accent";
import type { OrbState } from "./orb-motion";

const STATE_COLORS = {
  listening: { primary: "#f2748a", secondary: "#c9536a" },
  thinking: { primary: "#f6c453", secondary: "#c9940f" },
} as const;

export function getOrbColors(
  state: OrbState,
  accentValue: Accent,
): { primary: string; secondary: string } {
  if (state === "listening" || state === "thinking") {
    return STATE_COLORS[state];
  }

  const accent = ACCENTS.find(({ value }) => value === accentValue) ?? ACCENTS[0];
  return { primary: accent.from, secondary: accent.to };
}
