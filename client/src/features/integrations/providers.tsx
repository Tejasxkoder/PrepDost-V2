import type { ComponentType, SVGProps } from "react";
import { GithubIcon, LeetCodeIcon } from "@/components/shared/brand-icons";
import type { User } from "@/features/user/schemas";
import type { Provider } from "./schemas";

export interface ProviderMeta {
  id: Provider;
  label: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  iconTone?: string;
  userField: "githubUsername" | "leetcodeUsername";
  urlPrefix: string;
  placeholder: string;
  addTitle: string;
  highlight: string;
}

export const PROVIDERS: Record<Provider, ProviderMeta> = {
  github: {
    id: "github",
    label: "GitHub",
    Icon: GithubIcon,
    userField: "githubUsername",
    urlPrefix: "github.com/",
    placeholder: "octocat",
    addTitle: "Add your GitHub",
    highlight: "See a full year of contributions light up right here.",
  },
  leetcode: {
    id: "leetcode",
    label: "LeetCode",
    Icon: LeetCodeIcon,
    iconTone: "text-amber",
    userField: "leetcodeUsername",
    urlPrefix: "leetcode.com/u/",
    placeholder: "your-username",
    addTitle: "Add your LeetCode",
    highlight: "Track your solving streak and problems solved at a glance.",
  },
};

export const PROVIDER_ORDER: readonly Provider[] = ["github", "leetcode"];

export function getLinkedUsername(
  user: Pick<User, "githubUsername" | "leetcodeUsername">,
  provider: Provider,
) {
  return user[PROVIDERS[provider].userField];
}
