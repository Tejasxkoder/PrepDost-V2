import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createLevelMeter } from "./audio-level";

class MockAnalyser {
  fftSize = 0;
  smoothingTimeConstant = 0;

  getFloatTimeDomainData(samples: Float32Array) {
    samples.fill(0.1);
  }
}

class MockAudioNode {
  connect = vi.fn();
  disconnect = vi.fn();
}

class MockAudioContext {
  static instances: MockAudioContext[] = [];
  state = "running";
  destination = new MockAudioNode();
  analyser = new MockAnalyser();
  source = new MockAudioNode();

  constructor() {
    MockAudioContext.instances.push(this);
  }

  createAnalyser() {
    return this.analyser;
  }

  createMediaElementSource() {
    return this.source;
  }
}

describe("createLevelMeter", () => {
  beforeEach(() => {
    MockAudioContext.instances = [];
    vi.stubGlobal("AudioContext", MockAudioContext);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("measures normalized audio levels and disconnects its analyser when stopped", () => {
    const meter = createLevelMeter(document.createElement("audio"));

    expect(meter.getLevel()).toBeCloseTo(0.54);
    meter.stop();
    expect(meter.getLevel()).toBe(0);
    expect(MockAudioContext.instances[0]?.source.disconnect).toHaveBeenCalledWith(
      MockAudioContext.instances[0]?.analyser,
    );
  });

  it("reuses the media-element source across meters for the same audio element", () => {
    const audio = document.createElement("audio");

    createLevelMeter(audio);
    createLevelMeter(audio);

    expect(MockAudioContext.instances).toHaveLength(1);
  });
});
