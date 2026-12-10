"use client";

import { useTheme } from "next-themes";
import { ACCENTS, setAccent, useAccent } from "@/lib/accent";
import { useMounted } from "../hooks";
import { cssVars } from "../lib";
import { Reveal } from "./reveal";

/** Live accent + theme picker. Uses the same stores as the app, so the choice carries over. */
export function Customise() {
  const accent = useAccent();
  const mounted = useMounted();
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = !mounted || resolvedTheme !== "light";

  return (
    <section className="section" aria-labelledby="make-title">
      <div className="wrap">
        <Reveal className="customise">
          <div>
            <span className="eyebrow mono">MAKE IT YOURS</span>
            <h2 id="make-title">Make it yours</h2>
            <p>
              Five accent colours and dark or light themes, saved on your device. Try one: the whole
              page changes.
            </p>
          </div>
          <div className="customise-controls">
            <div className="swatches" role="group" aria-label="Accent colour">
              {ACCENTS.map((item) => (
                <button
                  key={item.value}
                  className="swatch"
                  type="button"
                  style={cssVars({ "--sw": item.from })}
                  aria-pressed={accent === item.value}
                  aria-label={item.label}
                  onClick={() => setAccent(item.value)}
                />
              ))}
            </div>
            <div className="seg" role="group" aria-label="Theme">
              <span className="seg-thumb" aria-hidden="true" />
              <button type="button" aria-pressed={isDark} onClick={() => setTheme("dark")}>
                Dark
              </button>
              <button type="button" aria-pressed={!isDark} onClick={() => setTheme("light")}>
                Light
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
