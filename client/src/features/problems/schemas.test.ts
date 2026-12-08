import { describe, expect, it } from "vitest";
import { formatTag, problemListSchema } from "./schemas";

describe("problemListSchema", () => {
  it("normalises the paginated backend response", () => {
    const result = problemListSchema.parse({
      problems: [
        {
          _id: "1",
          slug: "two-sum",
          title: "Two Sum",
          difficulty: "easy",
          tags: ["array"],
          companies: [],
          testCases: undefined,
        },
      ],
      total: 1,
      page: 1,
      totalPages: 1,
    });
    expect(result.items[0]).toMatchObject({ slug: "two-sum", difficulty: "easy" });
    expect(result.total).toBe(1);
  });
  it("rejects unknown difficulties", () => {
    expect(
      problemListSchema.safeParse({
        problems: [{ slug: "a", title: "A", difficulty: "Easy" }],
        total: 1,
        page: 1,
        totalPages: 1,
      }).success,
    ).toBe(false);
  });
  it("formats tags", () => expect(formatTag("dynamic-programming")).toBe("Dynamic Programming"));
});
