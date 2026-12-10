"use client";

import {
  ArrowLeft,
  Loader2,
  Mic,
  MicOff,
  RotateCcw,
  ScrollText,
  Volume2,
  VolumeX,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/config/routes";
import { FeedbackReport } from "@/features/interviews/components/feedback-report";
import { useAbandonInterview, useInterview } from "@/features/interviews/hooks";
import {
  INTERVIEW_TYPE_LABEL,
  VOICE_INTERVIEW_QUESTION_LIMIT,
} from "@/features/interviews/schemas";
import { getErrorMessage } from "@/lib/api/errors";
import { cn } from "@/lib/utils";
import { MAX_RECORDING_SECONDS, useRecorder, useSpeech } from "../audio";
import { useSendVoiceAnswer } from "../hooks";
import { useVoiceStore } from "../store";
import "../voice-room.css";
import { getPersona, usePreferredVoice } from "../personas";
import { SpokenCaption } from "./spoken-caption";
import { VoiceOrb, type OrbState } from "./prepdost-voice-orb";

const TOTAL_QUESTIONS = VOICE_INTERVIEW_QUESTION_LIMIT;

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const clock = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

const STATUS: Record<OrbState, { label: string; dot: string; text: string }> = {
  speaking: { label: "Speaking", dot: "bg-accent", text: "text-accent" },
  thinking: { label: "Thinking", dot: "bg-amber", text: "text-amber" },
  listening: { label: "Listening", dot: "bg-rose", text: "text-rose" },
  idle: { label: "Your turn", dot: "bg-fg-subtle", text: "text-fg-muted" },
};

function useElapsed(running: boolean) {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  return seconds;
}

export function VoiceSession({ id }: { id: string }) {
  const { data: interview, isPending, error } = useInterview(id);
  const sendVoice = useSendVoiceAnswer(id);
  const abandon = useAbandonInterview(id);
  const takePending = useVoiceStore((s) => s.take);
  const {
    speaking,
    speak,
    stop: stopSpeaking,
    replay,
    replayable,
    muted,
    setMuted,
    progressRef,
    levelRef: speechLevelRef,
  } = useSpeech();

  const preferredVoice = usePreferredVoice();
  const persona = getPersona(interview?.voice ?? preferredVoice);

  const [confirmEnd, setConfirmEnd] = useState(false);
  const [transcriptOpen, setTranscriptOpen] = useState<boolean | null>(null);
  const transcriptRef = useRef<HTMLDivElement>(null);

  const live = interview?.status === "in-progress";
  const elapsed = useElapsed(!!live);

  const submit = (blob: Blob | null) => {
    if (!blob) return toast.error("We didn’t catch any audio. Try again.");
    sendVoice.mutate(
      { audio: blob, voice: persona.id },
      {
        onSuccess: (turn) => speak(turn.audioBase64, turn.audioMimeType),
        onError: (err) =>
          toast.error(getErrorMessage(err, "Couldn’t process your answer. Please try again.")),
      },
    );
  };
  const recorder = useRecorder({ onLimit: submit });

  useEffect(() => {
    const first = takePending(id);
    if (first) speak(first.audioBase64, first.audioMimeType);
  }, [id, takePending, speak]);

  const messageCount = interview?.messages.length ?? 0;
  const question = interview?.messages.filter((m) => m.role === "assistant").at(-1)?.content ?? "";
  const open = transcriptOpen ?? !live;
  useEffect(() => {
    const el = transcriptRef.current;
    if (open && el) el.scrollTop = el.scrollHeight;
  }, [open, messageCount]);

  if (isPending) return <Skeleton className="mx-auto h-[70vh] max-w-5xl rounded-lg" aria-busy />;
  if (error || !interview) {
    return (
      <div role="alert" className="rounded-lg border border-border-soft bg-surface p-8 text-center">
        <p className="font-semibold">Couldn’t load this interview</p>
        <p className="mt-1 text-[13px] text-fg-muted">{getErrorMessage(error)}</p>
        <Button asChild variant="secondary" className="mt-4">
          <Link href={ROUTES.voice}>Back to Voice Mode</Link>
        </Button>
      </div>
    );
  }

  const working = sendVoice.isPending;
  const recording = recorder.state === "recording";
  const micBlocked = recorder.state === "denied" || recorder.state === "unsupported";

  const avatarState: OrbState = working
    ? "thinking"
    : recording
      ? "listening"
      : speaking
        ? "speaking"
        : "idle";

  const answers = interview.messages.filter((m) => m.role === "user");
  const lastAnswer =
    interview.messages.at(-1)?.role === "assistant" && answers.length > 0
      ? answers.at(-1)!.content
      : null;
  const questionNo = Math.min(TOTAL_QUESTIONS, answers.length + 1);
  const finished = interview.status === "completed";
  const endedLabel = finished ? "Interview complete" : "Interview ended";
  const status = !live && !speaking ? { ...STATUS.idle, label: endedLabel } : STATUS[avatarState];

  const toggleMic = () => {
    if (working || !live) return;
    if (recording) {
      void recorder.stop().then(submit);
      return;
    }
    stopSpeaking();
    void recorder.start();
  };

  const endInterview = () =>
    abandon.mutate(undefined, {
      onSuccess: () => {
        stopSpeaking();
        void recorder.cancel();
        setConfirmEnd(false);
      },
      onError: (err) => toast.error(getErrorMessage(err)),
    });

  const micLabel = working
    ? "Processing…"
    : recorder.state === "requesting"
      ? "Allow microphone access…"
      : recording
        ? `Listening · ${mmss(recorder.seconds)} / ${mmss(MAX_RECORDING_SECONDS)} · tap to send`
        : "Tap to answer";

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-4">
      <header className="flex items-start gap-3">
        <Button asChild variant="ghost" size="sm" className="mt-0.5 -ml-2">
          <Link href={ROUTES.voice} aria-label="Back to Voice Mode">
            <ArrowLeft className="size-4" />
          </Link>
        </Button>
        <div className="min-w-0 flex-1">
          <h1 className="text-[22px] leading-tight font-semibold">Voice Interview</h1>
          <p className="mt-0.5 truncate text-[13px] text-fg-muted">
            {INTERVIEW_TYPE_LABEL[interview.type]}
            {interview.company !== "General" ? ` · ${interview.company}` : ""}
            {` · ${interview.difficulty[0]!.toUpperCase()}${interview.difficulty.slice(1)}`}
          </p>
        </div>
        <div className="shrink-0 text-right">
          {live ? (
            <p className="font-mono text-[18px] leading-tight font-semibold tabular-nums">
              {clock(elapsed)}
            </p>
          ) : null}
          <p className="text-[12.5px] text-fg-muted">
            {live ? `Question ${questionNo} / ${TOTAL_QUESTIONS}` : endedLabel}
          </p>
        </div>
      </header>

      <div
        className="flex gap-1.5"
        role="progressbar"
        aria-label="Interview progress"
        aria-valuemin={0}
        aria-valuemax={TOTAL_QUESTIONS}
        aria-valuenow={finished ? TOTAL_QUESTIONS : answers.length}
      >
        {Array.from({ length: TOTAL_QUESTIONS }, (_, i) => {
          const done = finished || i < answers.length;
          const current = live && i === answers.length;
          return (
            <span
              key={i}
              className={cn(
                "h-1 flex-1 rounded-full transition-colors duration-500",
                done ? "bg-accent" : current ? "bg-accent/40" : "bg-border",
              )}
            />
          );
        })}
      </div>

      <section
        aria-label="Voice interview"
        className="flex flex-col items-center rounded-lg border border-border-soft bg-surface bg-[radial-gradient(560px_300px_at_50%_26%,rgba(var(--accent-rgb),0.09),transparent_70%)] px-5 pt-4 pb-4 text-center"
      >
        <div className="flex w-full flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 rounded-full border border-border-soft bg-bg/60 py-1.5 pr-2.5 pl-3 text-left">
            <span
              aria-hidden
              className="size-2.5 rounded-full"
              style={{
                background: `linear-gradient(135deg, ${persona.palette.primary}, ${persona.palette.secondary})`,
              }}
            />
            <span className="text-[12.5px] font-semibold">{persona.name} — AI Interviewer</span>
            <span className="hidden text-[11.5px] text-fg-subtle sm:inline">
              · {persona.trait}
            </span>
          </div>
        </div>

        <div className="relative mt-2 flex items-center justify-center">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 m-auto size-[clamp(250px,38vh,360px)] rounded-full blur-2xl"
            style={{
              background: `radial-gradient(circle, ${persona.palette.primary}26, ${persona.palette.secondary}14 48%, transparent 72%)`,
            }}
          />
          <VoiceOrb
            style={persona.orbStyle}
            palette={persona.palette}
            state={avatarState}
            levelRef={
              avatarState === "listening"
                ? recorder.levelRef
                : avatarState === "speaking"
                  ? speechLevelRef
                  : undefined
            }
            className="relative size-[clamp(240px,36vh,340px)]"
          />
        </div>

        <p
          role="status"
          className={cn(
            "mt-1 inline-flex items-center gap-2 rounded-full border border-border-soft bg-bg/60 px-3 py-1 text-[12.5px] font-semibold",
            status.text,
          )}
        >
          <span aria-hidden className={cn("size-2 rounded-full", status.dot)} />
          {status.label}
        </p>

        <div
          aria-live="polite"
          className="mt-4 max-w-2xl text-[18px] leading-snug font-medium sm:text-[20px]"
        >
          <SpokenCaption text={question} speaking={speaking} progressRef={progressRef} />
        </div>

        {lastAnswer ? (
          <div className="mt-4 w-full max-w-xl rounded-md border border-border-soft bg-surface-strong px-4 py-2.5 text-left">
            <p className="text-[10.5px] font-semibold tracking-wider text-fg-subtle uppercase">
              You said
            </p>
            <p className="mt-0.5 line-clamp-3 text-[13.5px] leading-relaxed text-fg-muted">
              {lastAnswer}
            </p>
          </div>
        ) : null}

        {live && micBlocked ? (
          <div
            role="alert"
            className="mt-6 flex max-w-md flex-col items-center gap-3 rounded-md border border-rose/30 bg-rose/8 p-4"
          >
            <MicOff className="size-6 text-rose" />
            <p className="text-[13.5px] leading-relaxed text-fg-muted">
              {recorder.state === "denied"
                ? "Microphone access is blocked. Allow it in your browser’s site settings, then try again."
                : "Recording isn’t supported in this browser. Try a recent Chrome, Edge or Safari."}
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {recorder.state === "denied" ? (
                <Button size="sm" variant="primary" onClick={() => void recorder.start()}>
                  Try again
                </Button>
              ) : null}
              <Button asChild size="sm" variant="secondary">
                <Link href={ROUTES.interviews}>Use the chat interview instead</Link>
              </Button>
            </div>
          </div>
        ) : null}

        {live && !micBlocked ? (
          <div className="mt-4 flex flex-col items-center gap-2">
            <div className="relative">
              {recording ? (
                <>
                  <span aria-hidden className="vr-mic-pulse" />
                  <span aria-hidden className="vr-mic-pulse" />
                </>
              ) : null}
              <button
                type="button"
                onClick={toggleMic}
                disabled={working || recorder.state === "requesting"}
                aria-pressed={recording}
                aria-label={
                  recording ? "Stop recording and send your answer" : "Start recording your answer"
                }
                className={cn(
                  "relative grid size-[72px] place-items-center rounded-full border-2 transition-all disabled:cursor-not-allowed disabled:opacity-60",
                  recording
                    ? "scale-105 border-rose bg-rose text-white shadow-[0_0_0_8px_rgba(242,116,138,0.14)]"
                    : "border-accent/50 bg-accent/12 text-accent hover:bg-accent hover:text-on-accent",
                )}
              >
                {working || recorder.state === "requesting" ? (
                  <Loader2 className="size-7 animate-spin" />
                ) : (
                  <Mic className="size-7" />
                )}
              </button>
            </div>
            <p className="text-[12.5px] text-fg-muted" role="status">
              {micLabel}
            </p>
          </div>
        ) : null}

        {live ? (
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <Button
              variant="secondary"
              onClick={() => setMuted(!muted)}
              aria-pressed={muted}
              className="min-w-24 font-bold"
            >
              {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
              {muted ? "Unmute" : "Mute"}
            </Button>
            {replayable && !speaking && !recording && !working ? (
              <Button variant="ghost" onClick={replay}>
                <RotateCcw className="size-4" />
                Replay
              </Button>
            ) : null}
            <Button variant="secondary" onClick={() => setConfirmEnd(true)} className="font-bold">
              End Interview
            </Button>
          </div>
        ) : (
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <Button asChild variant="primary">
              <Link href={ROUTES.voice}>New voice interview</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href={ROUTES.interviews}>All interviews</Link>
            </Button>
          </div>
        )}
      </section>

      {!live && finished && interview.feedback ? (
        <FeedbackReport feedback={interview.feedback} />
      ) : null}
      {!live && finished && !interview.feedback ? (
        <p className="rounded-md border border-border-soft bg-surface p-4 text-[13px] text-fg-muted">
          This interview is complete, but no feedback was generated.
        </p>
      ) : null}

      {open ? (
        <section
          id="voice-transcript"
          aria-label="Transcript"
          ref={transcriptRef}
          className="max-h-64 space-y-3.5 overflow-y-auto rounded-lg border border-border-soft bg-surface p-4"
        >
          {interview.messages.map((message, i) => (
            <div key={`${i}-${message.role}`}>
              <p className="text-[10.5px] font-semibold tracking-wider text-fg-subtle uppercase">
                {message.role === "user" ? "You" : "AI"}
              </p>
              <p className="mt-0.5 text-[13.5px] leading-relaxed whitespace-pre-line">
                {message.content}
              </p>
            </div>
          ))}
        </section>
      ) : null}

      <div className="flex items-center justify-between gap-3 px-1">
        <Button
          variant="secondary"
          size="sm"
          aria-expanded={open}
          aria-controls="voice-transcript"
          onClick={() => setTranscriptOpen(!open)}
        >
          <ScrollText className="size-3.5" />
          {open ? "Hide Transcript" : "Show Transcript"}
        </Button>
        <p className="flex items-center gap-1.5 text-[12.5px] font-semibold text-fg-muted">
          {muted ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
          {persona.name}
        </p>
      </div>

      <ConfirmDialog
        open={confirmEnd}
        onOpenChange={setConfirmEnd}
        title="End this interview?"
        description="Your answers so far are kept, but you won’t get a scored report for an unfinished interview."
        confirmLabel="End interview"
        pending={abandon.isPending}
        onConfirm={endInterview}
      />

    </div>
  );
}
