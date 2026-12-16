import mongoose from "mongoose"
import { InterviewModel, type IInterview } from "../models/interview.model.js"
import {
  getInterviewResponse,
  generateFeedback,
  MAX_INTERVIEW_MESSAGES,
} from "./ai.service.js"
import type { InterviewType, Difficulty } from "../models/interview.model.js"
import { resolveVoice } from "../types/voice.types.js"
import { logActivity } from "./stats.service.js"

export function resolvePromptVoice(voice?: string): string | undefined {
  return voice ? resolveVoice(voice) : undefined
}

interface CreateInterviewInput {
  userId: string
  type: InterviewType
  company?: string
  difficulty?: Difficulty
  voice?: string
  techStack?: string
}

export const createInterview = async (
  input: CreateInterviewInput,
  maxMessages = MAX_INTERVIEW_MESSAGES
) => {
  const voice = resolveVoice(input.voice)
  const promptVoice = resolvePromptVoice(input.voice)

  const interview = await InterviewModel.create({
    user: input.userId,
    type: input.type,
    company: input.company || "General",
    difficulty: input.difficulty || "medium",
    voice,
    ...(input.type === "technical" && input.techStack
      ? { techStack: input.techStack }
      : {}),
    messages: [],
  })

  const aiResponse = await getInterviewResponse(
    interview.type,
    interview.company,
    interview.difficulty,
    [],
    promptVoice,
    interview.techStack,
    maxMessages
  )

  interview.messages.push({
    role: "assistant",
    content: aiResponse.message,
    timestamp: new Date(),
  })
  interview.totalMessages = 1
  await interview.save()

  await logActivity(input.userId, "interview_started", {
    interviewId: interview._id.toString(),
    interviewType: input.type,
    company: input.company,
  })
  return {
    interviewId: interview._id,
    message: aiResponse.message,
    type: interview.type,
    company: interview.company,
    difficulty: interview.difficulty,
    voice,
  }

}

export const assertInterviewOpen = async (
  interviewId: string,
  userId: string
) => {
  if (!mongoose.isValidObjectId(interviewId)) {
    throw new Error("Interview not found")
  }

  const interview = await InterviewModel.findOne({
    _id: interviewId,
    user: userId,
  }).select("status")

  if (!interview) throw new Error("Interview not found")
  if (interview.status === "completed") throw new Error("Interview already completed")
  if (interview.status === "abandoned") throw new Error("Interview was abandoned")
  return interview
}

export const sendMessage = async (
  interviewId: string,
  userId: string,
  userMessage: string,
  voiceOverride?: string,
  maxMessages = MAX_INTERVIEW_MESSAGES
) => {
  await assertInterviewOpen(interviewId, userId)

  const interview = await InterviewModel.findOne({
    _id: interviewId,
    user: userId,
  })

  if (!interview) throw new Error("Interview not found")
  if (interview.status === "completed") throw new Error("Interview already completed")
  if (interview.status === "abandoned") throw new Error("Interview was abandoned")

  const voice = voiceOverride ? resolveVoice(voiceOverride) : resolveVoice(interview.voice)
  const promptVoice = resolvePromptVoice(voiceOverride)
  if (voiceOverride && interview.voice !== voice) {
    interview.voice = voice
  }

  interview.messages.push({
    role: "user",
    content: userMessage.trim(),
    timestamp: new Date(),
  })

  const aiResponse = await getInterviewResponse(
    interview.type,
    interview.company,
    interview.difficulty,
    interview.messages,
    promptVoice,
    interview.techStack,
    maxMessages
  )

  interview.messages.push({
    role: "assistant",
    content: aiResponse.message,
    timestamp: new Date(),
  })

  interview.totalMessages = interview.messages.length

  const isComplete =
    aiResponse.isComplete ||
    interview.messages.length >= maxMessages

  let feedback = null

  if (isComplete) {

    feedback = await generateFeedback(
      interview.messages,
      interview.type,
      interview.company
    )

    interview.feedback = feedback
    interview.status = "completed"

    const start = interview.createdAt.getTime()
    const end = Date.now()
    interview.durationMinutes = Math.round((end - start) / 60000)
  }

  await interview.save()
  if (isComplete) {
    await logActivity(userId, "interview_completed", {
      interviewId,
      interviewType: interview.type,
      company: interview.company,
      score: feedback?.overallScore,
    })
  }

  return {
    message: aiResponse.message,
    isComplete,
    feedback: isComplete ? feedback : null,
    voice,
  }
}

export const getUserInterviews = async (userId: string) => {
  return InterviewModel.find({ user: userId })
    .sort({ createdAt: -1 })
    .select("-messages")
}

export const getInterviewById = async (
  interviewId: string,
  userId: string
) => {
  if (!mongoose.isValidObjectId(interviewId)) {
    throw new Error("Interview not found")
  }

  const interview = await InterviewModel.findOne({
    _id: interviewId,
    user: userId,
  })

  if (!interview) throw new Error("Interview not found")
  return interview
}

export const deleteInterview = async (
  interviewId: string,
  userId: string
) => {
  const interview = await InterviewModel.findOneAndDelete({
    _id: interviewId,
    user: userId,
  })

  if (!interview) throw new Error("Interview not found")
  return interview
}

export const abandonInterview = async (
  interviewId: string,
  userId: string
) => {
  const interview = await InterviewModel.findOneAndUpdate(
    { _id: interviewId, user: userId, status: "in-progress" },
    { status: "abandoned" },
    { returnDocument: "after" }
  )

  if (!interview) throw new Error("Interview not found")
  return interview
}
