import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SettingsView } from "./settings-view";

const mocks = vi.hoisted(() => ({
  mutate: vi.fn(),
  user: { name: "Tejas", email: "demo@prepdost.dev" },
}));

vi.mock("@/features/auth/hooks", () => ({
  useSession: () => ({ data: mocks.user }),
  useLogout: () => ({ mutate: mocks.mutate }),
}));

vi.mock("@/features/user/hooks", () => ({
  useUpdateProfile: () => ({ mutate: mocks.mutate, isPending: false }),
  useChangePassword: () => ({ mutate: mocks.mutate, isPending: false }),
  useDeleteAccount: () => ({ mutate: mocks.mutate, isPending: false }),
}));

vi.mock("next-themes", () => ({
  useTheme: () => ({ theme: "dark", setTheme: vi.fn() }),
}));

vi.mock("@/lib/accent", () => ({
  ACCENTS: [{ value: "coral", label: "Coral", from: "#ff7185", to: "#ef536d" }],
  setAccent: vi.fn(),
  useAccent: () => "coral",
}));

vi.mock("@/components/shared/confirm-dialog", () => ({
  ConfirmDialog: () => null,
}));

describe("<SettingsView />", () => {
  it("keeps the settings sections left-aligned in the content area", () => {
    const { container } = render(<SettingsView />);

    expect(container.querySelector(".max-w-3xl")).not.toHaveClass("mx-auto");
  });
});
