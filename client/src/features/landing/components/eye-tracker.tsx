"use client";

import { useEffect } from "react";

/**
 * Decorative: the avatar eyes follow the pointer (fine pointers only, never with reduced motion).
 * Moves every `[data-eyes]` element on the page with one shared easing loop.
 */
export function EyeTracker() {
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const eyes = Array.from(document.querySelectorAll<HTMLElement>("[data-eyes]"));
    if (eyes.length === 0) return;

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;

    function tick() {
      x += (targetX - x) * 0.09;
      y += (targetY - y) * 0.09;
      for (const el of eyes) {
        el.style.transform = `translate(${(x * 0.75).toFixed(3)}em,${(y * 0.5).toFixed(3)}em)`;
      }
      frame =
        Math.abs(targetX - x) > 0.002 || Math.abs(targetY - y) > 0.002
          ? requestAnimationFrame(tick)
          : 0;
    }
    function start() {
      if (!frame) frame = requestAnimationFrame(tick);
    }
    function onMove(event: PointerEvent) {
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (event.clientY / window.innerHeight - 0.5) * 2;
      start();
    }
    function onLeave() {
      targetX = 0;
      targetY = 0;
      start();
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
      for (const el of eyes) el.style.transform = "";
    };
  }, []);

  return null;
}
