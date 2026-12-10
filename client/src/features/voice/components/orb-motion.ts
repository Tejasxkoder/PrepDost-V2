import type { OrbStyle } from "../personas";

type MotionPattern =
  "breathe" | "ripple" | "spiral" | "sweep" | "orbit" | "pulse" | "undulate" | "matrix";

export type OrbState = "idle" | "speaking" | "thinking" | "listening";

interface OrbMotionProfile {
  pattern: MotionPattern;
  speed: number;
  amplitude: number;
  phase: number;
  harmonic: number;
  rotation: number;
}

interface Point3 {
  x: number;
  y: number;
  z: number;
}

const PARTICLE_ROWS = 40;
const PARTICLE_COLUMNS = 84;

function createParticleDirections(rows: number, columns: number) {
  return Array.from({ length: (rows - 1) * columns }, (_, index) => {
    const row = Math.floor(index / columns) + 1;
    const column = index % columns;
    return {
      theta: ((column + (row % 2) * 0.5) / columns) * Math.PI * 2,
      phi: (row / rows) * Math.PI,
    };
  });
}

export const PARTICLE_DIRECTIONS = createParticleDirections(PARTICLE_ROWS, PARTICLE_COLUMNS);
export const DOT_MATRIX_DIRECTIONS = createParticleDirections(54, 100);

export const ORB_MOTION_PROFILES: Record<OrbStyle, OrbMotionProfile> = {
  "aurora-liquid": {
    pattern: "breathe",
    speed: 0.82,
    amplitude: 0.09,
    phase: 0.18,
    harmonic: 2.4,
    rotation: 0.24,
  },
  "particle-nebula": {
    pattern: "spiral",
    speed: 1.11,
    amplitude: 0.12,
    phase: 1.4,
    harmonic: 3.2,
    rotation: 0.18,
  },
  "acoustic-rings": {
    pattern: "ripple",
    speed: 0.92,
    amplitude: 0.105,
    phase: 2.3,
    harmonic: 6,
    rotation: 0.14,
  },
  "prism-core": {
    pattern: "pulse",
    speed: 1.28,
    amplitude: 0.08,
    phase: 0.7,
    harmonic: 4,
    rotation: 0.19,
  },
  "solar-ember": {
    pattern: "sweep",
    speed: 1.16,
    amplitude: 0.13,
    phase: 2,
    harmonic: 5,
    rotation: 0.27,
  },
  "halo-glass": {
    pattern: "breathe",
    speed: 0.66,
    amplitude: 0.07,
    phase: 3.3,
    harmonic: 3,
    rotation: 0.12,
  },
  "ribbon-flow": {
    pattern: "spiral",
    speed: 1.04,
    amplitude: 0.11,
    phase: 4.1,
    harmonic: 5,
    rotation: 0.22,
  },
  "orbital-swirl": {
    pattern: "orbit",
    speed: 1.34,
    amplitude: 0.1,
    phase: 5.2,
    harmonic: 2.4,
    rotation: 0.3,
  },
  "pulse-grid": {
    pattern: "pulse",
    speed: 1.52,
    amplitude: 0.1,
    phase: 1.8,
    harmonic: 6,
    rotation: 0.25,
  },
  "crystal-shard": {
    pattern: "undulate",
    speed: 0.78,
    amplitude: 0.07,
    phase: 3.1,
    harmonic: 4,
    rotation: 0.16,
  },
  "wave-bloom": {
    pattern: "sweep",
    speed: 1.39,
    amplitude: 0.12,
    phase: 0.55,
    harmonic: 3,
    rotation: 0.29,
  },
  "eclipse-ring": {
    pattern: "ripple",
    speed: 1.05,
    amplitude: 0.08,
    phase: 4.7,
    harmonic: 5,
    rotation: 0.12,
  },
  "lotus-weave": {
    pattern: "undulate",
    speed: 0.97,
    amplitude: 0.1,
    phase: 2.9,
    harmonic: 7,
    rotation: 0.18,
  },
  "monsoon-ripple": {
    pattern: "ripple",
    speed: 1.21,
    amplitude: 0.12,
    phase: 5.75,
    harmonic: 8,
    rotation: 0.26,
  },
  "dot-matrix": {
    pattern: "matrix",
    speed: 1.08,
    amplitude: 0.11,
    phase: 1.35,
    harmonic: 5.4,
    rotation: 0.23,
  },
};

export function getMotionEnergy(energy: number, pulse: number): number {
  return Math.min(1.8, Math.max(0, energy) + Math.min(1, Math.max(0, pulse)) * 0.9);
}

export function decaySpeakingPulse(pulse: number, delta: number): number {
  return pulse * Math.exp(-delta * 1.4);
}

function wave(profile: OrbMotionProfile, theta: number, phi: number, time: number): number {
  const drift = time * profile.speed;
  const { phase, harmonic } = profile;

  switch (profile.pattern) {
    case "breathe":
      return (
        Math.sin(drift + phase) * 0.35 + Math.sin(phi * harmonic - drift * 0.72 + phase) * 0.65
      );
    case "ripple":
      return Math.sin(phi * harmonic - drift + Math.sin(theta * 2 + phase) * 0.38);
    case "spiral":
      return Math.sin(theta * harmonic + phi * 2.7 - drift + phase);
    case "sweep":
      return Math.sin(theta * 1.6 + phi * harmonic * 0.55 + drift + phase);
    case "orbit":
      return Math.sin(theta * 2 - drift + phase) * Math.cos(phi * harmonic * 0.5);
    case "pulse": {
      const beat = Math.sin(drift + phase);
      return (
        Math.sign(beat) * Math.pow(Math.abs(beat), 3) * 0.48 +
        Math.sin(phi * harmonic + theta * 1.5 - drift * 0.5 + phase) * 0.52
      );
    }
    case "undulate":
      return Math.sin(theta * 2 + drift + phase) * Math.cos(phi * harmonic * 0.35 - drift * 0.7);
    case "matrix": {
      const grain =
        Math.sin(theta * 4.4 + drift * 0.42 + phase) * Math.cos(phi * 6.2 - drift * 0.53);
      const fold = Math.sin(theta * 7.1 - phi * 2.4 + drift * 0.31 + phase * 1.3);
      const scan = Math.sin(phi * 8.5 - drift * 0.8 + phase * 0.6);
      return grain * 0.46 + fold * 0.32 + scan * 0.22;
    }
  }
}

export function getParticleSurfacePoint(
  style: OrbStyle,
  theta: number,
  phi: number,
  time: number,
  energy = 0.65,
): Point3 {
  const profile = ORB_MOTION_PROFILES[style];
  const breathing = Math.sin(time * profile.speed * 0.62 + profile.phase + phi * 0.8) * 0.02;
  const activity = 0.58 + 0.42 * Math.min(1.8, Math.max(0, energy));
  const radius = 1 + breathing + profile.amplitude * wave(profile, theta, phi, time) * activity;
  const ring = Math.sin(phi);

  return {
    x: radius * ring * Math.cos(theta),
    y: radius * Math.cos(phi),
    z: radius * ring * Math.sin(theta),
  };
}
