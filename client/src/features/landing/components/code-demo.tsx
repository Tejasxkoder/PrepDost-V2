"use client";

import { clsx } from "clsx";
import { useState } from "react";
import { CODE, LANGS, type LangKey, type Token } from "../content";
import { usePrefersReducedMotion, useSwap, useTimeouts } from "../hooks";
import { PlayIcon } from "./icons";

type RunState = "idle" | "running" | "passed";

function renderToken(token: Token, index: number) {
  if (typeof token === "string") return token;
  const [kind, text] = token;
  return (
    <span key={index} className={kind}>
      {text}
    </span>
  );
}

/** A static sample solution with a language switcher and a fake "Run tests" button. */
export function CodeDemo() {
  const reduce = usePrefersReducedMotion();
  const later = useTimeouts();
  const { selected, shown, swapping, select } = useSwap<LangKey>("js");
  const [run, setRun] = useState<RunState>("idle");

  function runTests() {
    if (run === "running") return;
    setRun("running");
    later(() => setRun("passed"), reduce ? 0 : 900);
  }

  return (
    <div className="demo code-demo">
      <div className="code-top">
        <span className="code-problem">Two Sum</span>
        <div className="langs" role="group" aria-label="Language">
          {LANGS.map((lang) => (
            <button
              key={lang.key}
              type="button"
              aria-pressed={selected === lang.key}
              onClick={() => select(lang.key)}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>
      <div
        className={clsx("code-body", swapping && "swapping")}
        role="group"
        aria-label="Sample solution"
      >
        {CODE[shown].map((line, index) => (
          <div className="code-line" key={`${shown}-${index}`}>
            <span className="ln">{index + 1}</span>
            <span className="lc">{line.map(renderToken)}</span>
          </div>
        ))}
      </div>
      <div className="code-foot">
        <button
          className={clsx("run-btn", run === "running" && "running")}
          type="button"
          aria-busy={run === "running" || undefined}
          onClick={runTests}
        >
          <PlayIcon />
          Run tests
        </button>
        <span className={clsx("run-status", run === "passed" && "passed")} aria-live="polite">
          {run === "idle" && "2 sample tests · ready"}
          {run === "running" && "Running 2 sample tests…"}
          {run === "passed" && (
            <>
              <span className="ok">✓</span> 2/2 sample tests passed
            </>
          )}
        </span>
      </div>
      <div className="code-note">Hidden tests show pass or fail only.</div>
    </div>
  );
}
