import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { VOICE_PERSONAS } from "../personas";
import { VoiceOrb } from "./prepdost-voice-orb";
import { orbForMode } from "./voice-modes";

vi.mock("./VoiceOrb", () => ({
  VoiceOrb: ({
    kind,
    state,
    level,
  }: {
    kind: string;
    state: string;
    level: number | (() => number) | null;
  }) => (
    <div
      data-testid="engine-orb"
      data-kind={kind}
      data-state={state}
      data-level={typeof level === "function" ? level() : (level ?? "simulated")}
    />
  ),
}));

describe("PrepDost voice orb adapter", () => {
  it("selects the supplied orb design for every persona and forwards audio level", () => {
    const levelRef = { current: 0.72 };
    const personas = [...VOICE_PERSONAS];
    const { rerender } = render(
      <VoiceOrb
        style={personas[0]!.orbStyle}
        palette={personas[0]!.palette}
        state="listening"
        levelRef={levelRef}
      />,
    );

    for (const persona of personas) {
      rerender(
        <VoiceOrb
          style={persona.orbStyle}
          palette={persona.palette}
          state="listening"
          levelRef={levelRef}
        />,
      );
      const orb = screen.getByTestId("engine-orb");
      expect(orb).toHaveAttribute("data-kind", orbForMode(persona.id));
      expect(orb).toHaveAttribute("data-state", "listening");
      expect(orb).toHaveAttribute("data-level", "0.72");
    }
  });

  it("keeps the original synthetic animation when no audio meter is attached", () => {
    const persona = VOICE_PERSONAS[0]!;
    render(
      <VoiceOrb style={persona.orbStyle} palette={persona.palette} state="speaking" />,
    );

    expect(screen.getByTestId("engine-orb")).toHaveAttribute("data-level", "simulated");
  });
});
