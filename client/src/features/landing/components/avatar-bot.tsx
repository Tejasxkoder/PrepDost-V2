import { clsx } from "clsx";
import type { VoiceKey } from "../content";

/** The animated interviewer avatar. State only drives CSS (glow, mouth, thinking dots, ears). */
export function AvatarBot({ state, className }: { state: VoiceKey; className?: string }) {
  return (
    <div className={clsx("bot", className)} data-state={state} aria-hidden="true">
      <div className="av-glow" />
      <div className="av-ant">
        <i />
      </div>
      <div className="av-head">
        <span className="av-gloss" />
        <div className="av-screen">
          <div className="av-eyes" data-eyes="">
            <div className="av-eyerow">
              <i />
              <i />
            </div>
          </div>
          <div className="av-mouth" />
          <div className="think">
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
      <div className="av-ear l" />
      <div className="av-ear r" />
      <div className="av-shadow" />
    </div>
  );
}
