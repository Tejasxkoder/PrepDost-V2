"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

const noopSubscribe = () => () => undefined;

/** True after hydration. next-themes only knows the real theme on the client. */
export function useMounted(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

function mediaSubscribe(query: string) {
  return (onChange: () => void) => {
    if (typeof window.matchMedia !== "function") return () => undefined;
    const list = window.matchMedia(query);
    list.addEventListener("change", onChange);
    return () => list.removeEventListener("change", onChange);
  };
}

function mediaSnapshot(query: string) {
  return typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia(query).matches
    : false;
}

/** Mirrors `prefers-reduced-motion: reduce`; the CSS handles the visuals, this skips JS delays. */
export function usePrefersReducedMotion(): boolean {
  const query = "(prefers-reduced-motion: reduce)";
  return useSyncExternalStore(
    mediaSubscribe(query),
    () => mediaSnapshot(query),
    () => false,
  );
}

function scrollSubscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/** True once the page has scrolled past `offset` px (drives the glass header). */
export function useScrolled(offset = 8): boolean {
  return useSyncExternalStore(
    scrollSubscribe,
    () => window.scrollY > offset,
    () => false,
  );
}

/**
 * Flips to `true` the first time the element scrolls into view and stays there.
 * Without IntersectionObserver (old browsers, jsdom) it simply reveals on the next frame.
 */
export function useInView<T extends Element>({
  threshold,
  rootMargin,
}: { threshold?: number; rootMargin?: string } = {}) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setSeen(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, seen] as const;
}

/**
 * Two-phase tab switch used by the demos. `selected` (the pressed tab) updates at once, `shown`
 * (the content) follows after the fade-out, and clicks are ignored while a swap is running.
 * With reduced motion the content changes immediately.
 */
export function useSwap<T>(initial: T) {
  const reduce = usePrefersReducedMotion();
  const later = useTimeouts();
  const locked = useRef(false);
  const [selected, setSelected] = useState(initial);
  const [shown, setShown] = useState(initial);
  const [swapping, setSwapping] = useState(false);

  const select = useCallback(
    (next: T) => {
      if (locked.current || next === selected) return;
      setSelected(next);
      if (reduce) {
        setShown(next);
        return;
      }
      locked.current = true;
      setSwapping(true);
      later(() => {
        setShown(next);
        setSwapping(false);
        later(() => {
          locked.current = false;
        }, 180);
      }, 160);
    },
    [later, reduce, selected],
  );

  return { selected, shown, swapping, select };
}

/** setTimeout that is cleared automatically when the component unmounts. */
export function useTimeouts() {
  const ids = useRef(new Set<number>());

  useEffect(() => {
    const pending = ids.current;
    return () => {
      pending.forEach((id) => window.clearTimeout(id));
      pending.clear();
    };
  }, []);

  return useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      ids.current.delete(id);
      fn();
    }, ms);
    ids.current.add(id);
    return id;
  }, []);
}
