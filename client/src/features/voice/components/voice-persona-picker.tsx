"use client";

import { useId, useState } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import {
  SPECIALTY_LABEL,
  VOICE_PERSONAS,
  type VoicePersona,
  type VoiceSpecialty,
} from "../personas";
import { VoiceOrb } from "./prepdost-voice-orb";

type GenderFilter = "all" | "feminine" | "masculine";

const GENDER_FILTERS: readonly { value: GenderFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "feminine", label: "Feminine" },
  { value: "masculine", label: "Masculine" },
];

const SPECIALTY_FILTERS: readonly { value: "all" | VoiceSpecialty; label: string }[] = [
  { value: "all", label: "All" },
  { value: "hr", label: SPECIALTY_LABEL.hr },
  { value: "technical", label: SPECIALTY_LABEL.technical },
  { value: "dsa", label: SPECIALTY_LABEL.dsa },
  { value: "system-design", label: SPECIALTY_LABEL["system-design"] },
];

function PersonaCard({
  persona,
  active,
  onSelect,
}: {
  persona: VoicePersona;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onSelect}
      className={cn(
        "group flex flex-col gap-3 rounded-lg border p-3.5 text-left transition-colors",
        active
          ? "border-accent/55 bg-accent/8"
          : "border-border-soft bg-surface hover:border-accent/30 hover:bg-surface-strong",
      )}
    >
      <div className="flex items-center gap-3">
        <VoiceOrb
          style={persona.orbStyle}
          palette={persona.palette}
          state="speaking"
          className="size-36 shrink-0"
          aria-hidden
        />
        <div className="min-w-0 flex-1">
          <span className="truncate text-[14.5px] font-semibold">{persona.name}</span>
          <p className="mt-0.5 truncate text-[11.5px] text-fg-subtle">{persona.trait}</p>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {persona.specialties.map((specialty) => (
              <span
                key={specialty}
                className="rounded-full border border-border-soft px-2 py-0.5 text-[10px] text-fg-muted"
              >
                {SPECIALTY_LABEL[specialty]}
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="line-clamp-2 text-[12px] leading-relaxed text-fg-muted">
        {persona.personality}
      </p>
      <span
        className={cn(
          "mt-auto text-[11.5px] font-semibold",
          active ? "text-accent" : "text-fg-subtle group-hover:text-accent",
        )}
      >
        {active ? "Selected" : "Choose this interviewer"}
      </span>
    </button>
  );
}

interface VoicePersonaPickerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  value: string;
  onSelect: (voiceId: string) => void;
}

export function VoicePersonaPicker({
  open,
  onOpenChange,
  value,
  onSelect,
}: VoicePersonaPickerProps) {
  const [genderFilter, setGenderFilter] = useState<GenderFilter>("all");
  const [specialtyFilter, setSpecialtyFilter] = useState<"all" | VoiceSpecialty>("all");
  const titleId = useId();
  const shown = VOICE_PERSONAS.filter(
    (persona) =>
      (genderFilter === "all" || persona.gender === genderFilter) &&
      (specialtyFilter === "all" || persona.specialties.includes(specialtyFilter)),
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        aria-labelledby={titleId}
        className="top-[7vh] max-h-[86vh] w-[min(920px,94vw)] overflow-y-auto p-5 sm:p-6"
      >
        <DialogTitle id={titleId} className="text-[17px] font-semibold">
          Choose your AI interviewer
        </DialogTitle>
        <DialogDescription className="mt-1 text-[12.5px] leading-relaxed text-fg-muted">
          Choose an interviewer by specialty and voice gender. Deepgram Aura-2 currently has no
          Indian-English voice; a persona’s display name does not indicate its spoken accent.
        </DialogDescription>

        <DialogClose
          aria-label="Close"
          className="absolute top-3 right-3 rounded-md border border-border px-2.5 py-1 text-xs text-fg-muted transition-colors hover:border-accent/40 hover:text-fg"
        >
          Close
        </DialogClose>

        <div role="radiogroup" aria-label="Interview focus" className="mt-4 flex flex-wrap gap-1.5">
          {SPECIALTY_FILTERS.map((option) => {
            const active = specialtyFilter === option.value;
            const count = VOICE_PERSONAS.filter(
              (persona) =>
                option.value === "all" || persona.specialties.includes(option.value),
            ).length;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSpecialtyFilter(option.value)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-accent/35 bg-accent/10 text-accent"
                    : "border-border text-fg-muted hover:border-accent/25 hover:text-fg",
                )}
              >
                {option.label} ({count})
              </button>
            );
          })}
        </div>

        <div role="radiogroup" aria-label="Voice gender" className="mt-2 flex flex-wrap gap-1.5">
          {GENDER_FILTERS.map((option) => {
            const active = genderFilter === option.value;
            const count = VOICE_PERSONAS.filter(
              (persona) =>
                (option.value === "all" || persona.gender === option.value) &&
                (specialtyFilter === "all" || persona.specialties.includes(specialtyFilter)),
            ).length;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setGenderFilter(option.value)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-accent/35 bg-accent/10 text-accent"
                    : "border-border text-fg-muted hover:border-accent/25 hover:text-fg",
                )}
              >
                {option.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {shown.map((persona) => (
            <PersonaCard
              key={persona.id}
              persona={persona}
              active={persona.id === value}
              onSelect={() => {
                onSelect(persona.id);
                onOpenChange(false);
              }}
            />
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
