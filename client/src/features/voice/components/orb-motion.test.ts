import { describe, expect, it } from "vitest";
import {
  ORB_MOTION_PROFILES,
  DOT_MATRIX_DIRECTIONS,
  PARTICLE_DIRECTIONS,
  decaySpeakingPulse,
  getMotionEnergy,
  getParticleSurfacePoint,
} from "./orb-motion";

describe("particle orb motion", () => {
  const styles = Object.keys(ORB_MOTION_PROFILES) as (keyof typeof ORB_MOTION_PROFILES)[];

  it("keeps all 15 motion profiles animated and visually distinct on a spherical surface", () => {
    expect(styles).toHaveLength(15);

    const signatures = styles.map((style) => {
      const point = getParticleSurfacePoint(style, 0.86, 1.17, 0.8, 0.85);
      return `${point.x.toFixed(5)}:${point.y.toFixed(5)}:${point.z.toFixed(5)}`;
    });
    expect(new Set(signatures).size).toBe(15);

    for (const style of styles) {
      for (const time of [0, 0.8, 1.9, 3.4]) {
        const point = getParticleSurfacePoint(style, 1.2, 1.6, time, 0.9);
        const radius = Math.hypot(point.x, point.y, point.z);
        expect(radius).toBeGreaterThan(0.8);
        expect(radius).toBeLessThan(1.2);
      }

      const first = getParticleSurfacePoint(style, 1.2, 1.6, 0.2, 0.9);
      const later = getParticleSurfacePoint(style, 1.2, 1.6, 1.7, 0.9);
      expect(
        Math.hypot(first.x - later.x, first.y - later.y, first.z - later.z),
        style,
      ).toBeGreaterThan(0.005);
    }
  });

  it("uses a dense point field and gives speech a strong pulse that settles smoothly", () => {
    expect(PARTICLE_DIRECTIONS.length).toBeGreaterThan(3000);
    expect(DOT_MATRIX_DIRECTIONS.length).toBeGreaterThan(PARTICLE_DIRECTIONS.length * 1.5);

    const settled = getMotionEnergy(1, 0);
    const burst = getMotionEnergy(1, 1);
    expect(burst).toBeGreaterThan(settled * 1.5);

    const surfaceVariation = (energy: number) => {
      const radii = Array.from({ length: 48 }, (_, index) => {
        const theta = (index / 48) * Math.PI * 2;
        const point = getParticleSurfacePoint("lotus-weave", theta, 1.3, 0.9, energy);
        return Math.hypot(point.x, point.y, point.z);
      });
      const average = radii.reduce((sum, radius) => sum + radius, 0) / radii.length;
      return radii.reduce((sum, radius) => sum + (radius - average) ** 2, 0) / radii.length;
    };

    expect(surfaceVariation(burst)).toBeGreaterThan(surfaceVariation(settled));

    let pulse = 1;
    for (let frame = 0; frame < 90; frame++) {
      pulse = decaySpeakingPulse(pulse, 1 / 60);
    }

    expect(pulse).toBeGreaterThan(0);
    expect(pulse).toBeLessThan(0.2);
    expect(getMotionEnergy(1, pulse)).toBeLessThan(burst);
  });
});
