import { describe, expect, it } from "vitest";
import { cn, getInitials, slugify } from "./utils";

describe("utils", () => {
  it("cn merges conflicting tailwind classes", () => {
    expect(cn("px-2", "px-4", false && "hidden")).toBe("px-4");
  });
  it("getInitials takes first two words", () => {
    expect(getInitials("Tejas Kumar Singh")).toBe("TK");
    expect(getInitials("  tejas ")).toBe("T");
  });
  it("slugify normalises names", () => {
    expect(slugify("Longest Substring Without Repeating Characters")).toBe(
      "longest-substring-without-repeating-characters",
    );
    expect(slugify("  LRU  Cache! ")).toBe("lru-cache");
  });
});
