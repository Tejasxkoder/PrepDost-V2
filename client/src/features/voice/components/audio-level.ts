export interface LevelMeter {
  getLevel(): number;
  stop(): void;
}

export interface LevelMeterOptions {
  gain?: number;
}

type AudioContextCtor = typeof AudioContext;

const elementSources = new WeakMap<
  HTMLMediaElement,
  { ctx: AudioContext; node: MediaElementAudioSourceNode }
>();

function getAudioContextCtor(): AudioContextCtor {
  const w = window as unknown as {
    AudioContext?: AudioContextCtor;
    webkitAudioContext?: AudioContextCtor;
  };
  const Ctor = w.AudioContext ?? w.webkitAudioContext;
  if (!Ctor) throw new Error("Web Audio is not supported in this browser");
  return Ctor;
}

export function createLevelMeter(
  source: MediaStream | HTMLMediaElement,
  options: LevelMeterOptions = {},
): LevelMeter {
  const gain = options.gain ?? 6;
  const Ctor = getAudioContextCtor();

  let ctx: AudioContext;
  let node: AudioNode;
  const isStream = typeof MediaStream !== "undefined" && source instanceof MediaStream;

  if (isStream) {
    ctx = new Ctor();
    node = ctx.createMediaStreamSource(source as MediaStream);
  } else {
    const el = source as HTMLMediaElement;
    let entry = elementSources.get(el);
    if (!entry) {
      const c = new Ctor();
      const n = c.createMediaElementSource(el);
      n.connect(c.destination);
      entry = { ctx: c, node: n };
      elementSources.set(el, entry);
    }
    ctx = entry.ctx;
    node = entry.node;
  }

  const analyser = ctx.createAnalyser();
  analyser.fftSize = 512;
  analyser.smoothingTimeConstant = 0;
  node.connect(analyser);
  if (ctx.state === "suspended") void ctx.resume();

  const buf = new Float32Array(analyser.fftSize);
  let stopped = false;

  return {
    getLevel(): number {
      if (stopped) return 0;
      analyser.getFloatTimeDomainData(buf);
      let sum = 0;
      for (let i = 0; i < buf.length; i++) {
        const sample = buf[i] ?? 0;
        sum += sample * sample;
      }
      const rms = Math.sqrt(sum / buf.length);
      return Math.min(1, Math.max(0, rms - 0.01) * gain);
    },
    stop(): void {
      if (stopped) return;
      stopped = true;
      node.disconnect(analyser);
      if (isStream) void ctx.close();
    },
  };
}

export async function startMicMeter(options: LevelMeterOptions = {}): Promise<LevelMeter> {
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: true, noiseSuppression: true },
  });
  const meter = createLevelMeter(stream, options);
  return {
    getLevel: () => meter.getLevel(),
    stop: () => {
      meter.stop();
      stream.getTracks().forEach((t) => t.stop());
    },
  };
}
