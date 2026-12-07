import type { InterviewsApi } from "@/features/interviews/api";
import {
  INTERVIEW_MESSAGE_LIMIT,
  type ChatMessage,
  type Feedback,
  type InterviewDetail,
  type InterviewType,
} from "@/features/interviews/schemas";
import { ApiError } from "@/lib/api/errors";
import { delay } from "./delay";

/** Scripted interviewer so the UI is fully usable without the AI backend (dev/preview only). */
const QUESTIONS: Record<InterviewType, string[]> = {
  behavioral: [
    "Tell me about a time you disagreed with a teammate. How did you handle it?",
    "Describe a project you're proud of. What was your specific contribution?",
    "Tell me about a deadline you nearly missed. What did you do?",
    "How do you handle receiving critical feedback?",
    "Why do you want to work here, and what would you want to learn?",
  ],
  technical: [
    "Explain the difference between a process and a thread.",
    "How does indexing in a database speed up reads, and what does it cost on writes?",
    "What happens between typing a URL and seeing a page?",
    "How would you debug a memory leak in a Node.js service?",
    "Explain how you'd structure authentication for a web app.",
  ],
  dsa: [
    "Given an array, how would you find two numbers that add up to a target? Walk me through the complexity.",
    "How would you detect a cycle in a linked list?",
    "When would you choose a heap over sorting?",
    "Explain how you'd serialize and deserialize a binary tree.",
    "How would you find the longest palindromic substring?",
  ],
  "system-design": [
    "Design a URL shortener. Where do you start?",
    "How would you scale the read path for that service to 100k requests/sec?",
    "Where does caching fit, and what are the invalidation risks?",
    "How would you make it highly available across regions?",
    "What metrics and alerts would you set up before launch?",
  ],
};

const store = new Map<string, InterviewDetail>();
let counter = 0;

const message = (role: ChatMessage["role"], content: string): ChatMessage => ({
  role,
  content,
  timestamp: new Date().toISOString(),
});

function buildFeedback(interview: InterviewDetail): Feedback {
  const answers = interview.messages.filter((m) => m.role === "user");
  const avgLength =
    answers.reduce((sum, m) => sum + m.content.length, 0) / Math.max(1, answers.length);
  const base = Math.min(92, Math.round(52 + avgLength / 12));
  return {
    overallScore: base,
    communicationScore: Math.min(98, base + 4),
    technicalScore: Math.max(30, base - 6),
    problemSolvingScore: base,
    strengths: ["Clear, structured answers", "Good use of concrete examples"],
    weaknesses: ["Trade-offs could be stated more explicitly", "Some answers skipped edge cases"],
    suggestions: [
      "Lead with a one-line summary, then the details",
      "Quantify impact wherever you can",
    ],
    summary:
      "Solid session. You communicate clearly; push a little further on trade-offs and measurable outcomes. (Mock feedback — connect the real backend for AI-written reports.)",
  };
}

const find = (id: string) => {
  const interview = store.get(id);
  if (!interview) throw new ApiError("Interview not found", 404);
  return interview;
};

export const mockInterviewsApi: InterviewsApi = {
  async list() {
    await delay();
    return [...store.values()]
      .map(({ messages: _messages, ...summary }) => summary)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },
  async get(id) {
    await delay(200);
    return structuredClone(find(id));
  },
  async create(input) {
    await delay(700);
    const id = `mock-int-${++counter}`;
    const opening = QUESTIONS[input.type][0]!;
    store.set(id, {
      id,
      type: input.type,
      company: input.company ?? "General",
      difficulty: input.difficulty ?? "medium",
      status: "in-progress",
      messages: [
        message("assistant", `Hi! I'm your interviewer today. Let's begin.\n\n${opening}`),
      ],
      totalMessages: 1,
      durationMinutes: null,
      feedback: null,
      createdAt: new Date().toISOString(),
    });
    return {
      interviewId: id,
      message: store.get(id)!.messages[0]!.content,
      type: input.type,
      company: input.company ?? "General",
      difficulty: input.difficulty ?? "medium",
    };
  },
  async chat(id, text) {
    await delay(900);
    const interview = find(id);
    if (interview.status !== "in-progress")
      throw new ApiError(`Interview already ${interview.status}`, 500);

    interview.messages.push(message("user", text));
    const answered = interview.messages.filter((m) => m.role === "user").length;
    const done = interview.messages.length + 1 >= INTERVIEW_MESSAGE_LIMIT;

    if (done) {
      const closing = "Thanks, that's all my questions. I'll put your feedback together now.";
      interview.messages.push(message("assistant", closing));
      interview.status = "completed";
      interview.feedback = buildFeedback(interview);
      interview.durationMinutes = Math.max(1, answered * 2);
      interview.totalMessages = interview.messages.length;
      return { message: closing, isComplete: true, feedback: interview.feedback };
    }
    const next = QUESTIONS[interview.type][answered % QUESTIONS[interview.type].length]!;
    interview.messages.push(message("assistant", next));
    interview.totalMessages = interview.messages.length;
    return { message: next, isComplete: false, feedback: null };
  },
  async abandon(id) {
    await delay(200);
    find(id).status = "abandoned";
  },
  async remove(id) {
    await delay(200);
    find(id);
    store.delete(id);
  },
};

export function resetMockInterviews() {
  store.clear();
  counter = 0;
}
