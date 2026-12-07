"use client";

import { useEffect, useRef, type CSSProperties, type MutableRefObject } from "react";

export type WaveMode = "idle" | "speaking" | "thinking" | "listening";

const BARS = 41;

/** Deterministic bar shapes (no Math.random, so server and client render the same markup). */
const SHAPE = Array.from({ length: BARS }, (_, i) => {
  const x = (i - (BARS - 1) / 2) / ((BARS - 1) / 2);
  const envelope = 0.3 + 0.7 * Math.cos((x * Math.PI) / 2) ** 1.4;
  const wobble = 0.55 + 0.45 * Math.abs(Math.sin(i * 1.9 + 0.6));
  return {
    h: Math.round(8 + 32 * envelope * wobble),
    d: (0.38 + ((i * 37) % 11) * 0.05).toFixed(2) + "s",
    del: -(((i * 53) % 17) * 0.06).toFixed(2) + "s",
    k: (0.55 + ((i * 29) % 9) * 0.1).toFixed(2),
  };
});

/**
 * speaking: bars dance · thinking: a soft wave of dots · listening: bars follow the live mic level.
 * `levelRef` is read in a rAF loop and written straight to a CSS variable, so no React re-renders.
 */
export function VoiceWaveform({
  mode,
  levelRef,
}: {
  mode: WaveMode;
  levelRef?: MutableRefObject<number>;
}) {
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = el.current;
    if (!node || mode !== "listening" || !levelRef) return;
    let raf = 0;
    let smooth = 0;
    const tick = () => {
      smooth += (levelRef.current - smooth) * 0.35;
      node.style.setProperty("--lvl", smooth.toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      node.style.setProperty("--lvl", "0");
    };
  }, [mode, levelRef]);

  return (
    <div ref={el} className="vr-wave" data-mode={mode} aria-hidden>
      {SHAPE.map((bar, i) => (
        <i
          key={i}
          style={
            {
              "--h": bar.h,
              "--d": bar.d,
              "--del": bar.del,
              "--k": bar.k,
              "--i": i,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
