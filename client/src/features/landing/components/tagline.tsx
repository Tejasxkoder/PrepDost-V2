"use client";

import { clsx } from "clsx";
import { Fragment, type ReactNode } from "react";
import { TAGLINE, TAGLINE_HIGHLIGHT } from "../content";
import { useInView, usePrefersReducedMotion } from "../hooks";
import { cssVars } from "../lib";
import { Reveal } from "./reveal";

/** Word positions across both lines, so each word gets its own stagger index. */
const LINES = TAGLINE.map((line, lineIndex) => {
  const offset = TAGLINE.slice(0, lineIndex).reduce((sum, previous) => sum + previous.length, 0);
  return line.map((word, wordIndex) => ({ word, index: offset + wordIndex }));
});

/** Lights up (fades in) the first time the word scrolls into the reading zone. */
function Word({
  index,
  highlight,
  children,
}: {
  index: number;
  highlight: boolean;
  children: ReactNode;
}) {
  const reduce = usePrefersReducedMotion();
  const [ref, seen] = useInView<HTMLSpanElement>({
    threshold: 0.2,
    rootMargin: "0px 0px -30% 0px",
  });
  return (
    <span
      ref={ref}
      className={clsx("word", highlight && "hl", (reduce || seen) && "on")}
      style={cssVars({ "--i": index })}
    >
      {children}
    </span>
  );
}

export function Tagline() {
  return (
    <section className="tagline" aria-labelledby="tagline-title">
      <div className="wrap">
        <div className="tagline-inner">
          <Reveal as="span" className="eyebrow mono">
            THE POINT
          </Reveal>
          <Reveal as="p" id="tagline-title" delay={80} data-tagline="">
            {LINES.map((line, lineIndex) => (
              <Fragment key={lineIndex}>
                {lineIndex > 0 && <br />}
                {line.map(({ word, index }, wordIndex) => (
                  <Fragment key={index}>
                    {wordIndex > 0 && " "}
                    <Word index={index} highlight={word === TAGLINE_HIGHLIGHT}>
                      {word}
                    </Word>
                  </Fragment>
                ))}
              </Fragment>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
