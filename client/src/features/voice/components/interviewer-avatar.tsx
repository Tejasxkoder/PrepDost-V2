import { useId } from "react";
import { cn } from "@/lib/utils";

export type AvatarState = "idle" | "speaking" | "thinking" | "listening";

const STATE_LABEL: Record<AvatarState, string> = {
  idle: "Waiting for you",
  speaking: "Interviewer is speaking",
  thinking: "Interviewer is thinking",
  listening: "Interviewer is listening",
};

/**
 * The AI interviewer. Ring colour, orbit and ripples follow `state` (see voice-room.css);
 * the mouth moves while speaking and the eyes blink on their own.
 */
export function InterviewerAvatar({
  state,
  size,
  className,
}: {
  state: AvatarState;
  /** Fixed pixel size; omit to size it with `className` (e.g. a viewport-based clamp). */
  size?: number;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const clip = `vr-clip-${uid}`;
  const bg = `vr-bg-${uid}`;
  return (
    <div
      className={cn("vr-avatar", className)}
      data-state={state}
      style={size ? { width: size, height: size } : undefined}
      role="img"
      aria-label={STATE_LABEL[state]}
    >
      <span aria-hidden className="vr-ripple" />
      <span aria-hidden className="vr-ripple" />
      <span aria-hidden className="vr-spin" />
      <div className="vr-ring size-full overflow-hidden">
        <svg viewBox="0 0 200 200" className="size-full" aria-hidden focusable="false">
          <defs>
            <clipPath id={clip}>
              <circle cx="100" cy="100" r="100" />
            </clipPath>
            <linearGradient id={bg} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1a2b27" />
              <stop offset="1" stopColor="#0f1917" />
            </linearGradient>
          </defs>
          <g clipPath={`url(#${clip})`}>
            <rect width="200" height="200" fill={`url(#${bg})`} />
            {/* hair, behind everything */}
            <path
              d="M50 104C46 56 72 32 102 32c32 0 54 24 48 72l4 66c1 14-8 24-22 24H68c-14 0-23-10-22-24z"
              fill="#2a1a16"
            />
            {/* blazer */}
            <path d="M10 208c2-42 40-60 90-60s88 18 90 60z" fill="#2f3c52" />
            <path d="M76 150l24 42-20 16H52z" fill="#263248" />
            <path d="M124 150l-24 42 20 16h28z" fill="#263248" />
            {/* shirt */}
            <path d="M83 150l17 36 17-36z" fill="#f5f7f6" />
            {/* neck */}
            <path d="M88 124v24c0 9 24 9 24 0v-24z" fill="#e6aa8b" />
            <path d="M88 136c7 9 17 9 24 0v-12H88z" fill="#d4906f" opacity="0.65" />
            {/* ears + earrings */}
            <ellipse cx="66" cy="104" rx="4.6" ry="7.2" fill="#e9b394" />
            <ellipse cx="134" cy="104" rx="4.6" ry="7.2" fill="#e9b394" />
            <circle cx="66" cy="115.5" r="3.3" style={{ fill: "var(--accent)" }} />
            <circle cx="134" cy="115.5" r="3.3" style={{ fill: "var(--accent)" }} />
            {/* face */}
            <ellipse cx="100" cy="98" rx="34" ry="39" fill="#f3c6a9" />
            <ellipse cx="100" cy="116" rx="30" ry="22" fill="#eeb99a" opacity="0.35" />
            {/* hair, front + side-swept fringe */}
            <path
              d="M64 100C57 58 83 38 105 40c25 2 43 22 33 60-5-19-19-30-38-31-17 0-30 12-36 31z"
              fill="#2a1a16"
            />
            <path d="M64 98c-3 22-2 44 4 62-9-6-14-30-12-56z" fill="#2a1a16" />
            <path d="M136 98c3 22 2 44-4 62 9-6 14-30 12-56z" fill="#2a1a16" />
            {/* brows */}
            <path
              d="M75 87q10-6 19-1M106 86q9-5 19 1"
              stroke="#2a1a16"
              strokeWidth="2.6"
              fill="none"
              strokeLinecap="round"
            />
            {/* eyes */}
            <g className="vr-eyes">
              <ellipse cx="85" cy="99" rx="6.2" ry="5.2" fill="#fff" />
              <ellipse cx="115" cy="99" rx="6.2" ry="5.2" fill="#fff" />
              <circle cx="85.6" cy="99.6" r="3.1" fill="#2a1a16" />
              <circle cx="115.6" cy="99.6" r="3.1" fill="#2a1a16" />
              <circle cx="86.7" cy="98.4" r="1" fill="#fff" />
              <circle cx="116.7" cy="98.4" r="1" fill="#fff" />
              <path
                d="M78 96q7-6 14 0M108 96q7-6 14 0"
                stroke="#2a1a16"
                strokeWidth="1.6"
                fill="none"
                strokeLinecap="round"
              />
            </g>
            {/* nose */}
            <path
              d="M100 101c-2 8-3 11 1 12"
              stroke="#cf8b6f"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            {/* mouth */}
            <path d="M90.5 123q9.5 7 19 0q-9.5-3.2-19 0z" fill="#a8324c" />
            <ellipse
              className="vr-mouth-open"
              cx="100"
              cy="124.2"
              rx="5.6"
              ry="3.8"
              fill="#4b0f1d"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
