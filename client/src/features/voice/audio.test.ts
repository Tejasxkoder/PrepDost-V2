import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const audioLevel = vi.hoisted(() => ({ createLevelMeter: vi.fn() }));
vi.mock("./components/audio-level", () => audioLevel);

import { createLevelMeter } from "./components/audio-level";
import { useSpeech } from "./audio";

class MockAudio {
  static instances: MockAudio[] = [];
  currentTime = 0;
  duration = 1;
  muted = false;
  src: string;
  onplay: (() => void) | null = null;
  onended: (() => void) | null = null;
  onerror: (() => void) | null = null;
  onpause: (() => void) | null = null;

  constructor(src: string) {
    this.src = src;
    MockAudio.instances.push(this);
  }

  play() {
    this.onplay?.();
    return Promise.resolve();
  }

  pause() {
    this.onpause?.();
  }
}

describe("useSpeech audio levels", () => {
  let nextFrame: FrameRequestCallback | undefined;

  beforeEach(() => {
    MockAudio.instances = [];
    nextFrame = undefined;
    audioLevel.createLevelMeter.mockReturnValue({
      getLevel: () => 0.65,
      stop: vi.fn(),
    });
    vi.stubGlobal("Audio", MockAudio);
    vi.stubGlobal("AudioContext", class {});
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
      nextFrame = callback;
      return 1;
    });
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("measures interviewer playback through the provided audio meter", () => {
    const { result } = renderHook(() => useSpeech());

    act(() => result.current.speak("YQ==", "audio/wav"));
    act(() => nextFrame?.(16));

    expect(createLevelMeter).toHaveBeenCalledWith(MockAudio.instances[0]);
    expect(Reflect.get(result.current, "levelRef").current).toBe(0.65);
  });
});
