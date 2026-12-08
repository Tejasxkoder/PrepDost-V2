import { beforeEach, describe, expect, it } from "vitest";
import { ACCENT_STORAGE_KEY, DEFAULT_ACCENT, isAccent, readAccent, setAccent } from "./accent";

beforeEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.accent;
});

describe("accent", () => {
  it("defaults to emerald and ignores unknown stored values", () => {
    expect(readAccent()).toBe(DEFAULT_ACCENT);
    localStorage.setItem(ACCENT_STORAGE_KEY, "hotpink");
    expect(readAccent()).toBe("emerald");
    expect(isAccent("violet")).toBe(true);
    expect(isAccent("hotpink")).toBe(false);
  });

  it("applies the accent to <html> and remembers it", () => {
    setAccent("violet");
    expect(document.documentElement.dataset.accent).toBe("violet");
    expect(localStorage.getItem(ACCENT_STORAGE_KEY)).toBe("violet");
    expect(readAccent()).toBe("violet");
  });
});
