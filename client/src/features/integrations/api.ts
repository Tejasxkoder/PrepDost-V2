import { env } from "@/config/env";
import { apiClient } from "@/lib/api/client";
import { mockIntegrationsApi } from "@/mocks/integrations.mock";
import { activitySchemas, type ActivityByProvider, type Provider } from "./schemas";
import type { z } from "zod";

export interface IntegrationsApi {
  activity<P extends Provider>(provider: P, signal?: AbortSignal): Promise<ActivityByProvider[P]>;
}

// The server reads the linked username from the user's profile and fetches the live activity.
const httpIntegrationsApi: IntegrationsApi = {
  // The schema is picked at runtime by provider; the generic signature guarantees the caller's type.
  activity: <P extends Provider>(provider: P, signal?: AbortSignal) =>
    apiClient.get(`/users/integrations/${provider}`, {
      schema: activitySchemas[provider] as unknown as z.ZodType<ActivityByProvider[P]>,
      signal,
    }),
};

export const integrationsApi: IntegrationsApi = env.NEXT_PUBLIC_USE_MOCKS
  ? mockIntegrationsApi
  : httpIntegrationsApi;
