import { describe, expect, it } from "vitest";
import { VOICE_PERSONAS } from "../personas";
import { VOICE_MODES, orbForMode } from "./voice-modes";

describe("voice orb modes", () => {
  it("maps every Deepgram voice to its matching supplied orb design", () => {
    expect(VOICE_MODES).toHaveLength(14);
    expect(VOICE_MODES.map(({ id }) => id).sort()).toEqual(
      VOICE_PERSONAS.map(({ id }) => id).sort(),
    );
    expect(new Set(VOICE_MODES.map(({ orb }) => orb)).size).toBe(14);

    for (const mode of VOICE_MODES) {
      expect(orbForMode(mode.id)).toBe(mode.orb);
    }
  });

  it("uses Dot Matrix for an unknown voice id", () => {
    expect(orbForMode("unknown-voice")).toBe("dots");
  });
});
