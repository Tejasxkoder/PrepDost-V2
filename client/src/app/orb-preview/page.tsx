"use client";

import { VoiceOrb } from "@/features/voice/components/prepdost-voice-orb";
import { SPECIALTY_LABEL, VOICE_PERSONAS } from "@/features/voice/personas";

export default function OrbPreviewPage() {
  return (
    <main className="min-h-screen bg-bg px-6 py-10 text-fg">
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-[11px] tracking-widest text-accent uppercase">
          Temporary preview
        </p>
        <h1 className="mt-1 text-2xl font-semibold">All 14 interviewer orbs</h1>
        <p className="mt-1 text-[13px] text-fg-muted">
          Live WebGL animations using each Deepgram voice&apos;s assigned orb.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {VOICE_PERSONAS.map((persona) => (
            <div
              key={persona.id}
              className="flex flex-col items-center rounded-lg border border-border-soft bg-surface p-4"
            >
              <VoiceOrb
                style={persona.orbStyle}
                palette={persona.palette}
                state="speaking"
                className="size-40"
              />
              <p className="mt-3 text-[14px] font-semibold">{persona.name}</p>
              <p className="text-[11.5px] text-fg-subtle">
                {persona.trait} ·{" "}
                {persona.specialties.map((specialty) => SPECIALTY_LABEL[specialty]).join(", ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
