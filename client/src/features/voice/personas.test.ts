import { describe, expect, it } from "vitest";
import { ACCENTS } from "@/lib/accent";
import { VOICE_PERSONAS } from "./personas";

const INDIAN_PERSONA_NAMES = ["Anaya", "Kavya", "Meera", "Isha", "Arjun", "Kabir", "Rohan"];

describe("voice personas", () => {
  it("offers seven Indian-named personas with distinct orb styles and colors", () => {
    const indianPersonas = VOICE_PERSONAS.filter((persona) =>
      INDIAN_PERSONA_NAMES.includes(persona.name),
    );

    expect(VOICE_PERSONAS).toHaveLength(14);
    expect(indianPersonas).toHaveLength(7);
    expect(new Set(VOICE_PERSONAS.map((persona) => persona.orbStyle)).size).toBe(14);
    expect(
      new Set(
        VOICE_PERSONAS.map((persona) => `${persona.palette.primary}:${persona.palette.secondary}`),
      ).size,
    ).toBe(14);
  });

  it("uses Alice as the default persona with the app's default accent colors", () => {
    const persona = VOICE_PERSONAS[0]!;

    expect(persona.name).toBe("Alice");
    expect(persona.palette).toEqual({
      primary: ACCENTS[0].from,
      secondary: ACCENTS[0].to,
    });
    expect(persona.orbStyle).toBe("dot-matrix");
  });

  it("makes every requested interview specialty available with feminine and masculine voices", () => {
    for (const specialty of ["hr", "technical", "dsa", "system-design"] as const) {
      const matching = VOICE_PERSONAS.filter((persona) => persona.specialties.includes(specialty));

      expect(matching.length).toBeGreaterThan(0);
      expect(new Set(matching.map((persona) => persona.gender))).toEqual(
        new Set(["feminine", "masculine"]),
      );
    }
  });
});
