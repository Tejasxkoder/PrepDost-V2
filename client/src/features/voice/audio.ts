"use client";

import { useCallback, useEffect, useRef, useState, type MutableRefObject } from "react";

export type RecorderState = "idle" | "requesting" | "recording" | "denied" | "unsupported";

/** The server only accepts bare MIME types (no ";codecs=…"). Pick one the browser can record. */
function pickMimeType(): string | undefined {
  if (typeof MediaRecorder === "undefined") return undefined;
  return ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"].find(
    (type) => MediaRecorder.isTypeSupported(type),
  );
}

export const MAX_RECORDING_SECONDS = 120;

interface RecorderOptions {
  onLimit?: (blob: Blob | null) => void;
}

export function useRecorder({ onLimit }: RecorderOptions = {}) {
  const [state, setState] = useState<RecorderState>("idle");
  const [seconds, setSeconds] = useState(0);
  /** Live microphone level (0–1), written ~16×/s. A ref so the waveform can animate without re-rendering. */
  const levelRef: MutableRefObject<number> = useRef(0);
  const recorder = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const chunks = useRef<Blob[]>([]);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const resolveStop = useRef<((blob: Blob | null) => void) | null>(null);
  const meter = useRef<{ ctx: AudioContext; raf: number } | null>(null);
  const onLimitRef = useRef(onLimit);
  useEffect(() => {
    onLimitRef.current = onLimit;
  }, [onLimit]);

  const stopMeter = useCallback(() => {
    if (meter.current) {
      cancelAnimationFrame(meter.current.raf);
      void meter.current.ctx.close().catch(() => undefined);
      meter.current = null;
    }
    levelRef.current = 0;
  }, []);

  const startMeter = useCallback((media: MediaStream) => {
    try {
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      const ctx = new Ctor();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      ctx.createMediaStreamSource(media).connect(analyser);
      const data = new Uint8Array(analyser.fftSize);
      let last = 0;
      const tick = (now: number) => {
        if (!meter.current) return;
        meter.current.raf = requestAnimationFrame(tick);
        if (now - last < 60) return;
        last = now;
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (const v of data) {
          const d = (v - 128) / 128;
          sum += d * d;
        }
        levelRef.current = Math.min(1, Math.sqrt(sum / data.length) * 4);
      };
      meter.current = { ctx, raf: requestAnimationFrame(tick) };
    } catch {
      /* the level meter is cosmetic; recording works without it */
    }
  }, []);

  const cleanup = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    stopMeter();
    stream.current?.getTracks().forEach((track) => track.stop());
    stream.current = null;
    recorder.current = null;
  }, [stopMeter]);

  // release the microphone if the page is left mid-recording
  useEffect(() => () => cleanup(), [cleanup]);

  const stop = useCallback((): Promise<Blob | null> => {
    const active = recorder.current;
    if (!active || active.state === "inactive") return Promise.resolve(null);
    return new Promise((resolve) => {
      resolveStop.current = resolve;
      active.stop();
    });
  }, []);

  /** Stop and throw the audio away (used when the interview is ended mid-answer). */
  const cancel = useCallback(async () => {
    await stop();
  }, [stop]);

  const start = useCallback(async () => {
    const mimeType = pickMimeType();
    if (!mimeType || !navigator.mediaDevices?.getUserMedia) return setState("unsupported");

    setState("requesting");
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true },
      });
    } catch {
      return setState("denied");
    }

    chunks.current = [];
    const next = new MediaRecorder(stream.current, { mimeType });
    recorder.current = next;
    next.ondataavailable = (event) => event.data.size > 0 && chunks.current.push(event.data);
    next.onstop = () => {
      const base = mimeType.split(";")[0]!;
      const blob = chunks.current.length ? new Blob(chunks.current, { type: base }) : null;
      cleanup();
      setState("idle");
      setSeconds(0);
      resolveStop.current?.(blob);
      resolveStop.current = null;
    };
    next.start();
    startMeter(stream.current);
    setState("recording");
    setSeconds(0);
    timer.current = setInterval(() => {
      setSeconds((s) => {
        if (s + 1 >= MAX_RECORDING_SECONDS) void stop().then((blob) => onLimitRef.current?.(blob));
        return s + 1;
      });
    }, 1000);
  }, [cleanup, startMeter, stop]);

  return { state, seconds, levelRef, start, stop, cancel };
}

export function useSpeech() {
  const [speaking, setSpeaking] = useState(false);
  const [muted, setMutedState] = useState(false);
  const [replayable, setReplayable] = useState(false);
  const current = useRef<HTMLAudioElement | null>(null);
  const lastSrc = useRef<string | null>(null);
  const mutedRef = useRef(false);

  const stop = useCallback(() => {
    const audio = current.current;
    current.current = null;
    audio?.pause();
    setSpeaking(false);
  }, []);

  const play = useCallback((src: string) => {
    current.current?.pause();
    const audio = new Audio(src);
    audio.muted = mutedRef.current;
    current.current = audio;
    const ended = () => {
      if (current.current === audio) setSpeaking(false);
    };
    audio.onplay = () => setSpeaking(true);
    audio.onended = audio.onerror = audio.onpause = ended;
    // autoplay can be blocked: the question is on screen either way and "Replay" is offered
    void Promise.resolve(audio.play()).catch(ended);
  }, []);

  const speak = useCallback(
    (base64: string, mimeType: string) => {
      if (!base64) return;
      const src = `data:${mimeType};base64,${base64}`;
      lastSrc.current = src;
      setReplayable(true);
      play(src);
    },
    [play],
  );

  const replay = useCallback(() => {
    if (lastSrc.current) play(lastSrc.current);
  }, [play]);

  /** Muting keeps playback running (so the "speaking" state stays accurate) but silences it. */
  const setMuted = useCallback((value: boolean) => {
    mutedRef.current = value;
    setMutedState(value);
    if (current.current) current.current.muted = value;
  }, []);

  useEffect(() => () => current.current?.pause(), []);

  return { speaking, speak, stop, replay, replayable, muted, setMuted };
}
