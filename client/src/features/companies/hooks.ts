import { useQuery } from "@tanstack/react-query";
import { companiesApi } from "./api";

export const companyKeys = {
  all: ["companies"] as const,
  list: () => [...companyKeys.all, "list"] as const,
};

export function useCompanies(options: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: companyKeys.list(),
    queryFn: ({ signal }) => companiesApi.list(signal),
    enabled: options.enabled,
    staleTime: 10 * 60_000,
  });
}
