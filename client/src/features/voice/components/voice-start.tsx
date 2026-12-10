"use client";

import { Headphones, Mic, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { SetupForm } from "@/features/interviews/components/setup-form";
import { toCreateInput, type InterviewSetupValues } from "@/features/interviews/schemas";
import { ROUTES } from "@/config/routes";
import { getErrorMessage } from "@/lib/api/errors";
import { useStartVoiceInterview } from "../hooks";
import {
  getPersona,
  SPECIALTY_LABEL,
  setPreferredVoice,
  usePreferredVoice,
} from "../personas";
import { useVoiceStore } from "../store";
import { VoiceOrb } from "./prepdost-voice-orb";
import { VoicePersonaPicker } from "./voice-persona-picker";

const TIPS = [
  { icon: Headphones, text: "Use headphones in a quiet room for the cleanest transcript." },
  { icon: Mic, text: "Tap the mic to answer and tap again to send. Up to 2 minutes per answer." },
  { icon: ShieldCheck, text: "Audio is sent only to transcribe your answer. It isn’t stored." },
] as const;

export function VoiceStart() {
  const router = useRouter();
  const start = useStartVoiceInterview();
  const setPending = useVoiceStore((s) => s.setPending);
  const preferredVoice = usePreferredVoice();
  const persona = getPersona(preferredVoice);
  const [pickerOpen, setPickerOpen] = useState(false);

  const begin = (values: InterviewSetupValues) =>
    start.mutate(
      { ...toCreateInput(values), voice: persona.id },
      {
        onSuccess: (result) => {
          setPending({
            interviewId: result.interviewId,
            audioBase64: result.audioBase64,
            audioMimeType: result.audioMimeType,
          });
          router.push(ROUTES.voiceSession(result.interviewId));
        },
        onError: (error) =>
          toast.error(getErrorMessage(error, "Couldn’t start the voice interview.")),
      },
    );

  return (
    <>
      <PageHeader
        title="Voice Mode"
        description="Speak your answers out loud, like a real interview."
      />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,520px)_1fr]">
        <section className="rounded-lg border border-border-soft bg-surface p-6">
          <h2 className="mb-4 text-[16px] font-semibold">Set up your interview</h2>
          <SetupForm
            submitLabel="Start voice interview"
            pending={start.isPending}
            onSubmit={begin}
          />
        </section>
        <aside className="space-y-3 self-start">
          <section className="rounded-lg border border-border-soft bg-surface p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[12.5px] font-semibold text-fg-subtle">Your interviewer</h2>
              <Button size="sm" variant="ghost" onClick={() => setPickerOpen(true)}>
                Change
              </Button>
            </div>
            <div className="mt-2 flex items-center gap-4">
              <VoiceOrb
                style={persona.orbStyle}
                palette={persona.palette}
                state="speaking"
                className="size-36 shrink-0"
                aria-hidden
              />
              <div className="min-w-0">
                <p className="text-[15px] font-semibold">{persona.name}</p>
                <p className="text-[12px] text-fg-muted">
                  {persona.trait} ·{" "}
                  {persona.specialties.map((specialty) => SPECIALTY_LABEL[specialty]).join(", ")}
                </p>
              </div>
            </div>
            <p className="mt-3 text-[12.5px] leading-relaxed text-fg-muted">
              {persona.personality}
            </p>
          </section>
          {TIPS.map(({ icon: Icon, text }) => (
            <p
              key={text}
              className="flex gap-3 rounded-md border border-border-soft bg-surface p-3.5 text-[13px] text-fg-muted"
            >
              <Icon className="mt-0.5 size-4 shrink-0 text-accent" />
              {text}
            </p>
          ))}
        </aside>
      </div>

      <VoicePersonaPicker
        open={pickerOpen}
        onOpenChange={setPickerOpen}
        value={persona.id}
        onSelect={(voiceId) => {
          setPreferredVoice(voiceId);
        }}
      />
    </>
  );
}
