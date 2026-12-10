import { describe, expect, it } from "vitest";
import { wordStartFractions } from "./word-timing";

describe("wordStartFractions", () => {
  it("returns one ascending start per word, beginning at 0 and ending before 1", () => {
    const starts = wordStartFractions(["Could", "you", "walk", "me", "through", "it?"]);

    expect(starts).toHaveLength(6);
    expect(starts[0]).toBe(0);
    for (let i = 1; i < starts.length; i++) {
      expect(starts[i]!).toBeGreaterThan(starts[i - 1]!);
    }
    expect(starts.at(-1)!).toBeLessThan(1);
  });

  it("weights each word by its alphanumeric length", () => {
    // "I" = 1, "am" = 2, "here" = 4 → total 7
    expect(wordStartFractions(["I", "am", "here"])).toEqual([0, 1 / 7, 3 / 7]);
  });

  it("ignores punctuation when measuring word length", () => {
    // "Hi," = 2, "there!" = 5 → total 7
    expect(wordStartFractions(["Hi,", "there!"])).toEqual([0, 2 / 7]);
  });

  it("returns an empty list when there is nothing to say", () => {
    expect(wordStartFractions([])).toEqual([]);
  });
});
