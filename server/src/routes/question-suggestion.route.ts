import { Router } from "express";
import { submitQuestionSuggestion } from "../controllers/question-suggestion.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const questionSuggestionRouter = Router();

questionSuggestionRouter.post("/", protect, submitQuestionSuggestion);

export default questionSuggestionRouter;
