import { clsx } from "clsx";
import { WAVE_HEIGHTS } from "../content";
import { cssVars } from "../lib";

export type WaveMode = "speaking" | "live" | "idle";

export function Waveform({ mode, className }: { mode: WaveMode; className?: string }) {
  return (
    <div className={clsx("wave", mode, className)} aria-hidden="true">
      {WAVE_HEIGHTS.map((height, index) => (
        <i key={index} style={cssVars({ "--h": height, "--i": index + 1 })} />
      ))}
    </div>
  );
}
