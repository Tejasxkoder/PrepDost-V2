import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { VoicePersonaPicker } from "./voice-persona-picker";

vi.mock("./prepdost-voice-orb", () => ({
  VoiceOrb: () => <div data-testid="voice-orb" />,
}));

describe("<VoicePersonaPicker />", () => {
  it("filters by interview specialty and gender without showing vendor accent labels", async () => {
    const user = userEvent.setup();
    render(
      <VoicePersonaPicker
        open
        onOpenChange={vi.fn()}
        value="aura-2-thalia-en"
        onSelect={vi.fn()}
      />,
    );

    const dialog = await screen.findByRole("dialog");
    const focus = within(dialog).getByRole("radiogroup", { name: "Interview focus" });
    const gender = within(dialog).getByRole("radiogroup", { name: "Voice gender" });

    expect(within(focus).getByRole("radio", { name: /All \(14\)/ })).toBeInTheDocument();
    expect(dialog).not.toHaveTextContent(/\bAmerican\b|\bBritish\b|\bAustralian\b/);

    await user.click(within(focus).getByRole("radio", { name: /DSA/ }));
    await user.click(within(gender).getByRole("radio", { name: /Feminine/ }));

    expect(within(dialog).getByRole("button", { name: /Meera/ })).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: /Isha/ })).toBeInTheDocument();
    expect(within(dialog).queryByRole("button", { name: /Kabir/ })).not.toBeInTheDocument();
  });
});
