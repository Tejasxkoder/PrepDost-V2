"use client";

import { clsx } from "clsx";
import { useRef, useState } from "react";
import { TRANSCRIPT, VOICE, VOICE_STATES, type VoiceKey } from "../content";
import { usePrefersReducedMotion, useTimeouts } from "../hooks";
import { AvatarBot } from "./avatar-bot";
import { ChevronDown } from "./icons";
import { Reveal } from "./reveal";
import { Waveform, type WaveMode } from "./waveform";

const WAVE_MODE: Record<VoiceKey, WaveMode> = {
  speaking: "speaking",
  thinking: "idle",
  listening: "live",
};

export function VoiceSection() {
  const reduce = usePrefersReducedMotion();
  const later = useTimeouts();
  const hintTimer = useRef<number | undefined>(undefined);
  const [state, setState] = useState<VoiceKey>("speaking");
  /** The hint text trails `state` by a short fade so it doesn't jump. */
  const [hintKey, setHintKey] = useState<VoiceKey>("speaking");
  const [fading, setFading] = useState(false);
  const [transcriptOpen, setTranscriptOpen] = useState(false);

  function choose(next: VoiceKey) {
    if (next === state) return;
    setState(next);
    setFading(true);
    window.clearTimeout(hintTimer.current);
    hintTimer.current = later(
      () => {
        setHintKey(next);
        setFading(false);
      },
      reduce ? 0 : 140,
    );
  }

  const current = VOICE[state];

  return (
    <section className="section voice-section" id="voice" aria-labelledby="voice-title">
      <div className="wrap voice-grid">
        <Reveal className="voice-copy">
          <span className="eyebrow mono">VOICE INTERVIEW</span>
          <h2 id="voice-title">It speaks, listens and waits for you.</h2>
          <p className="voice-lead">
            Answers are spoken, never typed, so it feels like the real thing. The avatar changes
            colour with what it is doing. A transcript is one tap away.
          </p>
          <div className="voice-tabs" role="group" aria-label="Avatar state">
            {VOICE_STATES.map((key) => (
              <button
                key={key}
                type="button"
                data-voice={key}
                aria-pressed={state === key}
                onClick={() => choose(key)}
              >
                <span className="dot" />
                {VOICE[key].name}
              </button>
            ))}
          </div>
          <p
            className={clsx("voice-hint", fading && "fading")}
            data-state={state}
            aria-live="polite"
          >
            {VOICE[hintKey].hint}
          </p>
        </Reveal>

        <Reveal className="voice-stage" data-state={state} delay={80}>
          <div className="voice-card">
            <div className="voice-head">
              <span className="card-label">VOICE INTERVIEW · GOOGLE</span>
              <span className="status-chip">
                <span className="dot" />
                {current.name}
              </span>
            </div>
            <div className="bot-wrap">
              <AvatarBot state={state} className="bot-voice" />
            </div>
            <Waveform mode={WAVE_MODE[state]} />
            <p className="voice-caption">{current.caption}</p>
            <button
              className="transcript-btn"
              type="button"
              aria-expanded={transcriptOpen}
              aria-controls="transcript"
              onClick={() => setTranscriptOpen((open) => !open)}
            >
              <span className="t-label">
                {transcriptOpen ? "Hide transcript" : "Show transcript"}
              </span>
              <ChevronDown />
            </button>
            <div
              className={clsx("transcript", transcriptOpen && "open")}
              id="transcript"
              aria-hidden={!transcriptOpen}
            >
              <div>
                <div className="t-inner">
                  {TRANSCRIPT.map((line) => (
                    <div className="t-msg" key={line.text}>
                      <b>{line.who}</b>
                      {line.text}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
