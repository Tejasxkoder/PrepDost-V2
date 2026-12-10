import type { CSSProperties } from "react";

/** Typed helper for inline CSS custom properties (`style={cssVars({ "--d": "80ms" })}`). */
export function cssVars(vars: Record<`--${string}`, string | number>): CSSProperties {
  return vars as CSSProperties;
}
