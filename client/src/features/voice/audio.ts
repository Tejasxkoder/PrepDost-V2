"use client";

import { useCallback, useEffect, useRef, useState, type MutableRefObject } from "react";
import { createLevelMeter, type LevelMeter } from "./components/audio-level";

export type RecorderState = "idle" | "requesting" | "recording" | "denied" | "unsupported";

function pickMimeType(): string | undefined {
  if (typeof MediaRecorder === "undefined") return undefined;
  return ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"].find(
    (type) => MediaRecorder.isTypeSupported(type),
  );
}

export const MAX_RECORDING_SECONDS = 120;

function prepareSpeechAudio(
  audio: HTMLAudioElement,
  src: string,
  muted: boolean,
  onPlay: () => void,
  onEnd: () => void,
) {
  audio.onplay = null;
  audio.onended = null;
  audio.onerror = null;
  audio.onpause = null;
  audio.pause();
  audio.src = src;
  audio.currentTime = 0;
  audio.muted = muted;
  audio.onplay = onPlay;
  audio.onended = onEnd;
  audio.onerror = onEnd;
  audio.onpause = onEnd;
}

interface RecorderOptions {
  onLimit?: (blob: Blob | null) => void;
}

export function useRecorder({ onLimit }: RecorderOptions = {}) {
  const [state, setState] = useState<RecorderState>("idle");
  const [seconds, setSeconds] = useState(0);
  const levelRef: MutableRefObject<number> = useRef(0);
  const recorder = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const chunks = useRef<Blob[]>([]);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const resolveStop = useRef<((blob: Blob | null) => void) | null>(null);
  const meter = useRef<{ levelMeter: LevelMeter; raf: number } | null>(null);
  const onLimitRef = useRef(onLimit);
  useEffect(() => {
    onLimitRef.current = onLimit;
  }, [onLimit]);

  const stopMeter = useCallback(() => {
    const activeMeter = meter.current;
    if (activeMeter) {
      cancelAnimationFrame(activeMeter.raf);
      activeMeter.levelMeter.stop();
      meter.current = null;
    }
    levelRef.current = 0;
  }, []);

  const startMeter = useCallback((media: MediaStream) => {
    try {
      const levelMeter = createLevelMeter(media);
      let last = 0;
      const tick = (now: number) => {
        if (!meter.current) return;
        meter.current.raf = requestAnimationFrame(tick);
        if (now - last < 60) return;
        last = now;
        levelRef.current = levelMeter.getLevel();
      };
      meter.current = { levelMeter, raf: requestAnimationFrame(tick) };
    } catch {
      return;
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

  useEffect(() => () => cleanup(), [cleanup]);

  const stop = useCallback((): Promise<Blob | null> => {
    const active = recorder.current;
    if (!active || active.state === "inactive") return Promise.resolve(null);
    return new Promise((resolve) => {
      resolveStop.current = resolve;
      active.stop();
    });
  }, []);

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
  const progressRef = useRef(0);
  const progressRaf = useRef<number | null>(null);
  const levelRef = useRef(0);
  const levelMeter = useRef<LevelMeter | null>(null);

  const stopProgress = useCallback(() => {
    if (progressRaf.current !== null) cancelAnimationFrame(progressRaf.current);
    progressRaf.current = null;
    progressRef.current = 0;
  }, []);

  const stopLevelMeter = useCallback(() => {
    levelMeter.current?.stop();
    levelMeter.current = null;
    levelRef.current = 0;
  }, []);

  const stop = useCallback(() => {
    const audio = current.current;
    current.current = null;
    stopProgress();
    stopLevelMeter();
    audio?.pause();
    setSpeaking(false);
  }, [stopLevelMeter, stopProgress]);

  const play = useCallback(
    (src: string) => {
      const audio = current.current ?? new Audio();
      current.current = audio;
      stopProgress();
      stopLevelMeter();
      const ended = () => {
        if (current.current !== audio) return;
        setSpeaking(false);
        stopProgress();
        stopLevelMeter();
      };
      const onPlay = () => {
        setSpeaking(true);
        stopProgress();
        if (window.AudioContext || "webkitAudioContext" in window) {
          levelMeter.current = createLevelMeter(audio);
        }
        const tick = () => {
          if (current.current !== audio) return;
          const duration = audio.duration;
          progressRef.current =
            Number.isFinite(duration) && duration > 0
              ? Math.min(1, audio.currentTime / duration)
              : 0;
          levelRef.current = levelMeter.current?.getLevel() ?? 0;
          progressRaf.current = requestAnimationFrame(tick);
        };
        progressRaf.current = requestAnimationFrame(tick);
      };
      prepareSpeechAudio(audio, src, mutedRef.current, onPlay, ended);
      void Promise.resolve(audio.play()).catch(ended);
    },
    [stopLevelMeter, stopProgress],
  );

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

  const setMuted = useCallback((value: boolean) => {
    mutedRef.current = value;
    setMutedState(value);
    if (current.current) current.current.muted = value;
  }, []);

  useEffect(
    () => () => {
      const audio = current.current;
      current.current = null;
      audio?.pause();
      if (progressRaf.current !== null) cancelAnimationFrame(progressRaf.current);
      stopLevelMeter();
    },
    [stopLevelMeter],
  );

  return { speaking, speak, stop, replay, replayable, muted, setMuted, progressRef, levelRef };
}
