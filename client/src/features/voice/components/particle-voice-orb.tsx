"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import { useAccent } from "@/lib/accent";
import { cn } from "@/lib/utils";
import type { OrbPalette, OrbStyle } from "../personas";
import { getOrbColors } from "./orb-colors";
import {
  decaySpeakingPulse,
  DOT_MATRIX_DIRECTIONS,
  getMotionEnergy,
  getParticleSurfacePoint,
  ORB_MOTION_PROFILES,
  PARTICLE_DIRECTIONS,
  type OrbState,
} from "./orb-motion";

export type { OrbState } from "./orb-motion";

const LABEL: Record<OrbState, string> = {
  idle: "Waiting for you",
  speaking: "Interviewer is speaking",
  thinking: "Interviewer is thinking",
  listening: "Interviewer is listening",
};

const TARGET: Record<OrbState, number> = {
  idle: 0.3,
  speaking: 1,
  thinking: 0.5,
  listening: 0.82,
};

const SIZE = 720;

interface ProjectedPoint {
  x: number;
  y: number;
  z: number;
  theta: number;
}

interface OrbView {
  size: number;
  center: number;
  radius: number;
}

function rgb(hex: string): [number, number, number] {
  const value = hex.replace("#", "");
  const full = value.length === 3 ? value.replace(/./g, "$&$&") : value;
  const number = Number.parseInt(full.slice(0, 6), 16);
  return [(number >> 16) & 255, (number >> 8) & 255, number & 255];
}

function colorRamp(primary: string, secondary: string): string[] {
  const first = rgb(secondary);
  const last = rgb(primary);
  return Array.from({ length: 256 }, (_, index) => {
    const amount = index / 255;
    const channels = first.map((value, channel) =>
      Math.round(value + (last[channel]! - value) * amount),
    );
    return `rgb(${channels.join(", ")})`;
  });
}

function rgba(hex: string, alpha: number): string {
  const [red, green, blue] = rgb(hex);
  return `rgba(${red}, ${green}, ${blue}, ${Math.min(1, Math.max(0, alpha))})`;
}

function rotate(point: ProjectedPoint, xAngle: number, yAngle: number): ProjectedPoint {
  const cosY = Math.cos(yAngle);
  const sinY = Math.sin(yAngle);
  const rotatedX = point.x * cosY + point.z * sinY;
  const rotatedZ = -point.x * sinY + point.z * cosY;
  const cosX = Math.cos(xAngle);
  const sinX = Math.sin(xAngle);

  return {
    x: rotatedX,
    y: point.y * cosX - rotatedZ * sinX,
    z: point.y * sinX + rotatedZ * cosX,
    theta: point.theta,
  };
}

function viewOf(size: number): OrbView {
  return { size, center: size / 2, radius: size * 0.39 };
}

function project(point: ProjectedPoint, view: OrbView): ProjectedPoint {
  const perspective = 1 + point.z * 0.12;
  return {
    x: view.center + point.x * view.radius * perspective,
    y: view.center + point.y * view.radius * perspective,
    z: point.z,
    theta: point.theta,
  };
}

function render(
  context: CanvasRenderingContext2D,
  view: OrbView,
  style: OrbStyle,
  time: number,
  energy: number,
  pulse: number,
  colors: { primary: string; secondary: string; ramp: string[] },
) {
  const { size, center, radius } = view;
  const profile = ORB_MOTION_PROFILES[style];
  const motionEnergy = getMotionEnergy(energy, pulse);
  const xAngle =
    0.24 + Math.sin(time * profile.speed * 0.23 + profile.phase) * (0.14 + pulse * 0.12);
  const yAngle = time * profile.rotation * (1 + pulse * 1.6) + profile.phase;
  const projected: ProjectedPoint[] = [];
  const directions = style === "dot-matrix" ? DOT_MATRIX_DIRECTIONS : PARTICLE_DIRECTIONS;

  context.clearRect(0, 0, size, size);

  const glow = context.createRadialGradient(
    center,
    center,
    radius * 0.12,
    center,
    center,
    radius * 1.24,
  );
  glow.addColorStop(0, rgba(colors.primary, 0.11 + energy * 0.04 + pulse * 0.06));
  glow.addColorStop(0.55, rgba(colors.secondary, 0.07 + energy * 0.04 + pulse * 0.05));
  glow.addColorStop(1, rgba(colors.secondary, 0));
  context.fillStyle = glow;
  context.fillRect(0, 0, size, size);

  for (const direction of directions) {
    const point = getParticleSurfacePoint(
      style,
      direction.theta,
      direction.phi,
      time,
      motionEnergy,
    );
    const rotated = rotate({ ...point, theta: direction.theta }, xAngle, yAngle);
    projected.push(project(rotated, view));
  }

  projected.sort((a, b) => a.z - b.z);
  for (const point of projected) {
    const depth = (point.z + 1) / 2;
    const tint = Math.min(
      1,
      Math.max(
        0,
        0.48 + (point.x / (radius * 2)) * 0.34 + Math.sin(point.theta + time * 0.12) * 0.12,
      ),
    );
    const color = colors.ramp[Math.round(tint * 255)]!;
    const dotScale = style === "dot-matrix" ? 0.0022 : 0.00255;
    const dotRadius = size * dotScale * (0.55 + depth * 0.9) * (1 + pulse * 0.45);
    const alpha = (0.14 + depth * 0.72) * (0.78 + Math.min(1, motionEnergy) * 0.22);

    context.globalAlpha = alpha;
    context.fillStyle = color;
    context.beginPath();
    context.arc(point.x, point.y, dotRadius, 0, Math.PI * 2);
    context.fill();
  }
  context.globalAlpha = 1;
}

interface VoiceOrbProps {
  style: OrbStyle;
  palette: OrbPalette;
  state: OrbState;
  className?: string;
  animate?: boolean;
  levelRef?: MutableRefObject<number>;
  progressRef?: MutableRefObject<number>;
  wordStarts?: number[];
  "aria-hidden"?: boolean;
}

export function VoiceOrb({
  style,
  state,
  className,
  animate = true,
  levelRef,
  progressRef,
  wordStarts,
  "aria-hidden": ariaHidden,
}: VoiceOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const accent = useAccent();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const palette = getOrbColors(state, accent);
    const colors = { ...palette, ramp: colorRamp(palette.primary, palette.secondary) };
    const fit = () => {
      const cssSize = canvas.getBoundingClientRect().width || 320;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const size = Math.round(Math.max(64, Math.min(SIZE, cssSize * dpr)));
      if (canvas.width !== size || canvas.height !== size) {
        canvas.width = size;
        canvas.height = size;
      }
    };

    fit();
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!animate || reducedMotion) {
      render(context, viewOf(canvas.width), style, 0, TARGET[state], 0, colors);
      return;
    }

    let raf = 0;
    let last = 0;
    let time = 0.8;
    let energy = TARGET[state];
    let pulse = state === "speaking" ? 1 : 0;
    let lastWord = -1;

    const frame = (delta: number) => {
      time += delta * (0.9 + energy * 0.7 + pulse * 0.8) * ORB_MOTION_PROFILES[style].speed;
      energy += (TARGET[state] - energy) * Math.min(1, delta * 2.2);

      const level =
        state === "listening" && levelRef ? Math.min(1, Math.max(0, levelRef.current)) : 0;
      const activity = state === "listening" ? Math.min(1.1, 0.55 + level * 0.9) : energy;

      if (state === "speaking" && progressRef && wordStarts && wordStarts.length > 1) {
        const progress = Math.min(1, Math.max(0, progressRef.current));
        let index = -1;
        for (let i = 0; i < wordStarts.length; i++) {
          if (progress >= wordStarts[i]!) index = i;
          else break;
        }
        if (progress > 0 && index !== lastWord) pulse = Math.max(pulse, 1);
        lastWord = index;
      }
      pulse = decaySpeakingPulse(pulse, delta);

      render(context, viewOf(canvas.width), style, time, Math.min(1.15, activity), pulse, colors);
      raf = requestAnimationFrame((now) => {
        const elapsed = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
        last = now;
        frame(elapsed);
      });
    };

    render(context, viewOf(canvas.width), style, time, energy, 0, colors);
    raf = requestAnimationFrame((now) => {
      last = now;
      frame(0.016);
    });

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(fit);
      observer.observe(canvas);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
    };
  }, [accent, animate, levelRef, progressRef, state, style, wordStarts]);

  return (
    <div
      className={cn("voice-orb relative select-none", className)}
      role="img"
      aria-label={LABEL[state]}
      aria-hidden={ariaHidden}
    >
      <canvas ref={canvasRef} width={SIZE} height={SIZE} className="size-full" aria-hidden />
    </div>
  );
}
