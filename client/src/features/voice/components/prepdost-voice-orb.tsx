"use client";

import { useCallback, type MutableRefObject } from "react";
import { cn } from "@/lib/utils";
import { VOICE_PERSONAS, type OrbPalette, type OrbStyle } from "../personas";
import { VoiceOrb as EngineVoiceOrb } from "./VoiceOrb";
import type { OrbState } from "./orb-engine";
import { orbForMode } from "./voice-modes";

export type { OrbState } from "./orb-engine";

interface PrepDostVoiceOrbProps {
  style: OrbStyle;
  palette: OrbPalette;
  state: OrbState;
  className?: string;
  animate?: boolean;
  levelRef?: MutableRefObject<number>;
  "aria-hidden"?: boolean;
}

const LABEL: Record<OrbState, string> = {
  idle: "Waiting for you",
  speaking: "Interviewer is speaking",
  thinking: "Interviewer is thinking",
  listening: "Interviewer is listening",
};

export function VoiceOrb({
  style,
  state,
  className,
  animate = true,
  levelRef,
  "aria-hidden": ariaHidden,
}: PrepDostVoiceOrbProps) {
  const persona = VOICE_PERSONAS.find((candidate) => candidate.orbStyle === style);
  const kind = orbForMode(persona?.id ?? VOICE_PERSONAS[0]!.id);
  const getLevel = useCallback(
    () => Math.min(1, Math.max(0, levelRef?.current ?? 0)),
    [levelRef],
  );

  return (
    <div
      className={cn("voice-orb relative select-none", className)}
      role="img"
      aria-label={LABEL[state]}
      aria-hidden={ariaHidden}
    >
      <EngineVoiceOrb
        kind={kind}
        state={state}
        level={levelRef ? getLevel : null}
        size="100%"
        paused={!animate}
        className="size-full"
      />
    </div>
  );
}
