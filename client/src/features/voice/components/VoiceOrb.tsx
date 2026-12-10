"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { createOrb } from "./orb-engine";
import type { OrbController, OrbKind, OrbState } from "./orb-engine";

export interface VoiceOrbProps {
  kind: OrbKind;
  state?: OrbState;
  level?: number | (() => number) | null;
  size?: number | string;
  paused?: boolean;
  dpr?: number;
  className?: string;
  style?: CSSProperties;
  label?: string;
}

export function VoiceOrb({
  kind,
  state = "idle",
  level = null,
  size = 320,
  paused = false,
  dpr,
  className,
  style,
  label,
}: VoiceOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctlRef = useRef<OrbController | null>(null);
  const pauseFlags = useRef({ manual: paused, offscreen: false });
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const ctl = createOrb(el, kind, { dpr });
    ctlRef.current = ctl;
    setSupported(ctl !== null);
    return () => {
      ctl?.destroy();
      if (ctlRef.current === ctl) ctlRef.current = null;
    };
  }, [kind, dpr]);

  useEffect(() => {
    ctlRef.current?.setState(state);
  }, [state, kind, dpr]);
  useEffect(() => {
    ctlRef.current?.setLevel(level);
  }, [level, kind, dpr]);
  useEffect(() => {
    pauseFlags.current.manual = paused;
    ctlRef.current?.setPaused(paused || pauseFlags.current.offscreen);
  }, [paused, kind, dpr]);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (!entry) return;
      const f = pauseFlags.current;
      f.offscreen = !entry.isIntersecting;
      ctlRef.current?.setPaused(f.manual || f.offscreen);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!supported) {
    return (
      <div
        className={className}
        role={label ? "img" : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        style={{
          width: size,
          height: size,
          display: "grid",
          placeItems: "center",
          ...style,
        }}
      >
        <div
          style={{
            width: "60%",
            height: "60%",
            borderRadius: "50%",
            background:
              "radial-gradient(circle at 35% 30%, #fff 0%, #a78bfa 25%, #6d28d9 60%, transparent 72%)",
            filter: "blur(1px)",
          }}
        />
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{ width: size, height: size, display: "block", ...style }}
    />
  );
}
