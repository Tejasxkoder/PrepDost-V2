import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RichText } from "./rich-text";

describe("<RichText />", () => {
  it("renders paragraphs, bullet lists and inline code", () => {
    const { container } = render(
      <RichText
        text={"Find `nums` quickly.\n\nConstraints:\n- 1 <= n <= 10\n- values are unique"}
      />,
    );
    expect(screen.getByText("nums").tagName).toBe("CODE");
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(container.querySelectorAll("p")).toHaveLength(2);
  });

  it("never turns server text into markup", () => {
    const { container } = render(
      <RichText text={'<img src=x onerror="alert(1)"> and <script>x()</script>'} />,
    );
    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector("script")).toBeNull();
    expect(container).toHaveTextContent("<img src=x onerror");
  });
});
