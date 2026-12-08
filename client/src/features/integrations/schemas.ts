import { z } from "zod";

export const providerSchema = z.enum(["github", "leetcode"]);
export type Provider = z.infer<typeof providerSchema>;

const activityDaySchema = z.object({
  date: z.string(),
  count: z.number(),
  level: z.number().int().min(0).max(4),
});
export type ActivityDay = z.infer<typeof activityDaySchema>;

export const githubActivitySchema = z.object({
  provider: z.literal("github"),
  username: z.string(),
  profileUrl: z.string(),
  totalContributions: z.number(),
  days: z.array(activityDaySchema),
});

export const leetcodeActivitySchema = z.object({
  provider: z.literal("leetcode"),
  username: z.string(),
  profileUrl: z.string(),
  streak: z.number(),
  totalActiveDays: z.number(),
  solved: z.number(),
  days: z.array(activityDaySchema),
});

export type GithubActivity = z.infer<typeof githubActivitySchema>;
export type LeetcodeActivity = z.infer<typeof leetcodeActivitySchema>;
export interface ActivityByProvider {
  github: GithubActivity;
  leetcode: LeetcodeActivity;
}

export const activitySchemas = {
  github: githubActivitySchema,
  leetcode: leetcodeActivitySchema,
} as const;

const GITHUB_USERNAME_RE = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;
const LEETCODE_USERNAME_RE = /^[A-Za-z0-9_-]{1,40}$/;

export const usernameSchemas = {
  github: z.string().regex(GITHUB_USERNAME_RE, "Enter a valid GitHub username"),
  leetcode: z.string().regex(LEETCODE_USERNAME_RE, "Enter a valid LeetCode username"),
} as const;

/** Accepts `@name`, `name`, or a pasted profile URL and returns the bare username. */
export function normalizeUsername(provider: Provider, raw: string): string {
  let value = raw.trim().replace(/^@/, "");
  const url = /^(?:https?:\/\/)?(?:www\.)?(github\.com|leetcode\.com)\/(?:u\/)?([^/?#\s]+)/i.exec(
    value,
  );
  if (url?.[2]) {
    const host = url[1]!.toLowerCase();
    if ((provider === "github") === (host === "github.com")) value = url[2];
  }
  return value.replace(/\/+$/, "");
}
