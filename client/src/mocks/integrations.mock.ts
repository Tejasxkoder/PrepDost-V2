import type { IntegrationsApi } from "@/features/integrations/api";
import type { ActivityDay } from "@/features/integrations/schemas";
import { ApiError } from "@/lib/api/errors";
import { delay } from "./delay";
import { getMockSessionUser } from "./auth.mock";

/** Small seeded PRNG so a given username always renders the same year. */
function seededRandom(seed: string) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

function buildDays(seed: string): ActivityDay[] {
  const rand = seededRandom(seed);
  const now = new Date();
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return Array.from({ length: 365 }, (_, i) => {
    const date = new Date(today - (364 - i) * 86_400_000).toISOString().slice(0, 10);
    const r = rand();
    const level = r < 0.45 ? 0 : r < 0.68 ? 1 : r < 0.85 ? 2 : r < 0.95 ? 3 : 4;
    return { date, level, count: level === 0 ? 0 : level * 2 - Math.floor(rand() * 2) };
  });
}

export const mockIntegrationsApi: IntegrationsApi = {
  async activity(provider) {
    await delay(500);
    const user = getMockSessionUser();
    const username = provider === "github" ? user?.githubUsername : user?.leetcodeUsername;
    if (!username) throw new ApiError("Account is not linked", 400);
    if (username.toLowerCase() === "ghost") throw new ApiError("User not found", 404);

    const days = buildDays(`${provider}:${username}`);
    const total = days.reduce((sum, d) => sum + d.count, 0);

    if (provider === "github") {
      return {
        provider,
        username,
        profileUrl: `https://github.com/${username}`,
        totalContributions: total,
        days,
      } as never;
    }
    let streak = 0;
    for (let i = days.length - 1; i >= 0 && days[i]!.count > 0; i--) streak++;
    return {
      provider,
      username,
      profileUrl: `https://leetcode.com/u/${username}/`,
      streak,
      totalActiveDays: days.filter((d) => d.count > 0).length,
      solved: Math.round(total / 3),
      days,
    } as never;
  },
};
