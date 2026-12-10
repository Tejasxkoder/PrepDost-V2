import type { Response } from "express";
import { ENV } from "../config/env.js";
import type { AuthRequest } from "../middlewares/auth.middleware.js";
import { questionSuggestionSchema } from "../schemas/question-suggestion.schema.js";
import { sendMail } from "../services/mail.service.js";
import { logger } from "../utils/logger.js";
import { sendError, sendSuccess } from "../utils/response.utils.js";

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character]!;
  });

export const submitQuestionSuggestion = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  const validation = questionSuggestionSchema.safeParse(req.body);
  if (!validation.success) {
    const errors = Object.fromEntries(
      validation.error.issues.map((issue) => [String(issue.path[0]), issue.message]),
    );
    sendError(res, "Please check the company and question fields.", 422, errors);
    return;
  }

  if (!ENV.CONTRIBUTION_INBOX || !ENV.SMTP_HOST) {
    sendError(res, "Question suggestions are not configured right now.", 503);
    return;
  }

  const { company, question, context } = validation.data;
  const text = [
    `Company: ${company}`,
    `Interview question: ${question}`,
    context ? `Additional context: ${context}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");

  try {
    await sendMail({
      to: ENV.CONTRIBUTION_INBOX,
      subject: "New PrepDost question suggestion",
      text,
      html: `<pre style="white-space:pre-wrap;font:inherit">${escapeHtml(text)}</pre>`,
    });
  } catch (error) {
    logger.error("question-suggestion.email", "Failed to send a question suggestion", {
      message: error instanceof Error ? error.message : String(error),
    });
    sendError(res, "Couldn’t send the question suggestion right now.", 503);
    return;
  }

  sendSuccess(res, "Question suggestion sent.", { received: true }, 201);
};
