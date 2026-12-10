"use client";

import { clsx } from "clsx";
import { COMPANIES, COMPANY_NAMES, type CompanyName } from "../content";
import { useSwap } from "../hooks";
import { ArrowRight } from "./icons";

export function CompanyDemo() {
  const { selected, shown, swapping, select } = useSwap<CompanyName>("Google");
  const problems = COMPANIES[shown];

  return (
    <div className="demo co-demo">
      <div className="co-tabs" role="group" aria-label="Company">
        {COMPANY_NAMES.map((name) => (
          <button
            key={name}
            className="co-tab"
            type="button"
            aria-pressed={selected === name}
            onClick={() => select(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <ul className={clsx("co-list", swapping && "swapping")} aria-live="polite">
        {problems.map(([title, difficulty]) => (
          <li className="co-problem" key={`${shown}-${title}`}>
            <span>{title}</span>
            <span className={clsx("diff", difficulty.toLowerCase())}>{difficulty}</span>
          </li>
        ))}
      </ul>
      <div className="co-foot">
        <span>{problems.length} problems · updated weekly</span>
        <a href="#cta">
          Start a mock <ArrowRight size={13} strokeWidth={2.4} />
        </a>
      </div>
    </div>
  );
}
