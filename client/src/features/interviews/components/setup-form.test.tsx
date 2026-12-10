import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { renderApp } from "@/test/render";
import { SetupForm } from "./setup-form";

describe("<SetupForm />", () => {
  it("asks for a stack only for Technical interviews and requires it before submit", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    renderApp(<SetupForm submitLabel="Start interview" onSubmit={onSubmit} />);

    expect(screen.queryByLabelText(/technology stack/i)).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Technical/ }));
    const stack = screen.getByLabelText(/technology stack/i);
    expect(stack).toBeRequired();
    await user.click(screen.getByRole("button", { name: "Start interview" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/add your tech stack/i);
    expect(onSubmit).not.toHaveBeenCalled();

    await user.type(stack, "React, TypeScript, Node.js");
    await user.click(screen.getByRole("button", { name: "Start interview" }));
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ type: "technical", techStack: "React, TypeScript, Node.js" }),
    );

    await user.click(screen.getByRole("button", { name: /DSA/ }));
    expect(screen.queryByLabelText(/technology stack/i)).not.toBeInTheDocument();
  });
});
