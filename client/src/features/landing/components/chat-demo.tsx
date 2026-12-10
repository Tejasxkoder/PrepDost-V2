"use client";

import { clsx } from "clsx";
import { useEffect, useRef, useState } from "react";
import { CHAT_SAMPLE } from "../content";
import { usePrefersReducedMotion } from "../hooks";
import { ReplayIcon } from "./icons";

/** Sample interview chat. Replay re-mounts the stream so the messages animate in again. */
export function ChatDemo() {
  const reduce = usePrefersReducedMotion();
  const [run, setRun] = useState(0);
  const [replaying, setReplaying] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function replay() {
    if (reduce) return;
    window.clearTimeout(timer.current);
    setRun((count) => count + 1);
    setReplaying(true);
    timer.current = window.setTimeout(() => setReplaying(false), 2200);
  }

  return (
    <div className={clsx("demo chat-demo", replaying && "replaying")}>
      <div className="demo-head">
        <div className="tags">
          <span className="tag on">Technical</span>
          <span className="tag">Google</span>
          <span className="tag">Medium</span>
        </div>
        <div className="demo-tools">
          <span className="demo-label">SAMPLE SESSION</span>
          <button
            className="replay-btn"
            type="button"
            aria-label="Replay sample session"
            onClick={replay}
          >
            <ReplayIcon />
            Replay
          </button>
        </div>
      </div>
      <div className="chat-stream" key={run}>
        {CHAT_SAMPLE.map((message) => (
          <div key={message.text} className={clsx("chat-msg", message.from)}>
            {message.text}
          </div>
        ))}
      </div>
    </div>
  );
}
