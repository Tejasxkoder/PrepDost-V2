import { z } from "zod";
import { env } from "@/config/env";
import { apiClient } from "@/lib/api/client";
import { mockCompaniesApi } from "@/mocks/companies.mock";
import { companySummarySchema, type CompanySummary } from "./schemas";

export interface CompaniesApi {
  list(signal?: AbortSignal): Promise<CompanySummary[]>;
}

const httpCompaniesApi: CompaniesApi = {
  list: (signal) =>
    apiClient.get("/problems/companies", { schema: z.array(companySummarySchema), signal }),
};

export const companiesApi: CompaniesApi = env.NEXT_PUBLIC_USE_MOCKS
  ? mockCompaniesApi
  : httpCompaniesApi;
