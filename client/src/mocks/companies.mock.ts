import type { CompaniesApi } from "@/features/companies/api";
import { delay } from "./delay";
import { MOCK_COMPANIES } from "./data/companies";

export const mockCompaniesApi: CompaniesApi = {
  async list() {
    await delay();
    return MOCK_COMPANIES;
  },
};
