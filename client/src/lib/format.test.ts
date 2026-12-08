import { describe, expect, it } from "vitest";
import { clamp, formatMinutes, timeAgo } from "./format";

const NOW = Date.parse("2026-10-04T12:00:00Z");

describe("timeAgo", () => {
  it.each([
    [NOW - 10_000, "just now"],
    [NOW - 5 * 60_000, "5 minutes ago"],
    [NOW - 3 * 3_600_000, "3 hours ago"],
    [NOW - 86_400_000, "yesterday"],
    [NOW - 3 * 86_400_000, "3 days ago"],
  ])("%s → %s", (time, expected) => {
    expect(timeAgo(time, NOW)).toBe(expected);
  });
  it("returns an empty string for bad input", () => {
    expect(timeAgo("not a date", NOW)).toBe("");
  });
});

describe("formatMinutes / clamp", () => {
  it("formats durations", () => {
    expect(formatMinutes(0)).toBe("<1 min");
    expect(formatMinutes(12)).toBe("12 min");
    expect(formatMinutes(75)).toBe("1h 15m");
    expect(formatMinutes(null)).toBe("");
  });
  it("clamps", () => {
    expect(clamp(150, 0, 100)).toBe(100);
    expect(clamp(-5, 0, 100)).toBe(0);
  });
});
