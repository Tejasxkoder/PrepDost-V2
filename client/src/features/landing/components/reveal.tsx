"use client";

import { clsx } from "clsx";
import type { ElementType, ReactNode } from "react";
import { useInView } from "../hooks";
import { cssVars } from "../lib";

interface RevealProps {
  as?: "div" | "article" | "header" | "p" | "span";
  /** Stagger in ms. */
  delay?: number;
  className?: string;
  id?: string;
  children: ReactNode;
  [dataAttr: `data-${string}`]: string | undefined;
}

/** Fades and lifts its content in the first time it scrolls into view (adds `.in`). */
export function Reveal({ as = "div", delay, className, children, ...rest }: RevealProps) {
  const [ref, seen] = useInView<HTMLElement>({ threshold: 0.14, rootMargin: "0px 0px -40px 0px" });
  // A cast, not an annotation: an annotation would be narrowed to the literal union and type `ref` as a div.
  const Tag = as as ElementType;
  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={clsx(className, seen && "in")}
      style={delay ? cssVars({ "--d": `${delay}ms` }) : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
