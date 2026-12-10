import { describe, expect, it } from "vitest";
import { getOrbColors } from "./orb-colors";

describe("voice orb state colors", () => {
  it("uses the app accent while idle and speaking", () => {
    expect(getOrbColors("idle", "sky")).toEqual({
      primary: "#38bdf8",
      secondary: "#2496c8",
    });
    expect(getOrbColors("speaking", "rose")).toEqual({
      primary: "#fb7185",
      secondary: "#d14a63",
    });
  });

  it("uses pink while listening and yellow while thinking regardless of theme", () => {
    expect(getOrbColors("listening", "emerald")).toEqual({
      primary: "#f2748a",
      secondary: "#c9536a",
    });
    expect(getOrbColors("thinking", "emerald")).toEqual({
      primary: "#f6c453",
      secondary: "#c9940f",
    });
  });
});
