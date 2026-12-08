import { useQuery } from "@tanstack/react-query";
import { ApiError } from "@/lib/api/errors";
import { integrationsApi } from "./api";
import type { Provider } from "./schemas";

export const integrationKeys = {
  // username is part of the key: relinking a different account must not show stale data
  activity: (provider: Provider, username: string | null | undefined) =>
    ["integrations", provider, username] as const,
};

export function useIntegrationActivity<P extends Provider>(
  provider: P,
  username: string | null | undefined,
) {
  return useQuery({
    queryKey: integrationKeys.activity(provider, username),
    queryFn: ({ signal }) => integrationsApi.activity(provider, signal),
    enabled: Boolean(username),
    staleTime: 30 * 60_000, // the server caches for 30 min too
    retry: (count, error) => !(error instanceof ApiError && error.status < 500) && count < 1,
  });
}
