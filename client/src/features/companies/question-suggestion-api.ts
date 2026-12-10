import { apiClient } from "@/lib/api/client";
import {
  questionSuggestionResponseSchema,
  type QuestionSuggestionInput,
} from "./schemas";

export const questionSuggestionApi = {
  submit: (input: QuestionSuggestionInput) =>
    apiClient.post("/question-suggestions", input, {
      schema: questionSuggestionResponseSchema,
    }),
};
