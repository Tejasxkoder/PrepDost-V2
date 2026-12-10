"use client";

import { useSyncExternalStore } from "react";
import { safeStorage } from "@/lib/storage";

export type OrbStyle =
  | "aurora-liquid"
  | "particle-nebula"
  | "acoustic-rings"
  | "prism-core"
  | "solar-ember"
  | "halo-glass"
  | "ribbon-flow"
  | "orbital-swirl"
  | "pulse-grid"
  | "crystal-shard"
  | "wave-bloom"
  | "eclipse-ring"
  | "lotus-weave"
  | "monsoon-ripple"
  | "dot-matrix";

export type VoiceRole =
  "hr" | "technical" | "mentor" | "behavioral" | "system-design" | "managerial";

export type VoiceSpecialty = "hr" | "technical" | "dsa" | "system-design";

export interface OrbPalette {
  primary: string;
  secondary: string;
}

export interface VoicePersona {
  id: string;
  name: string;
  gender: "feminine" | "masculine";
  accent: string;
  role: VoiceRole;
  specialties: VoiceSpecialty[];
  trait: string;
  personality: string;
  previewText: string;
  orbStyle: OrbStyle;
  palette: OrbPalette;
}

export const DEFAULT_VOICE_ID = "aura-2-thalia-en";
export const VOICE_STORAGE_KEY = "prepdost-voice";
const VOICE_CHANGE_EVENT = "prepdost:voice";

export const ROLE_LABEL: Record<VoiceRole, string> = {
  hr: "HR",
  technical: "Technical",
  mentor: "Mentor",
  behavioral: "Behavioral",
  "system-design": "System Design",
  managerial: "Managerial",
};

export const SPECIALTY_LABEL: Record<VoiceSpecialty, string> = {
  hr: "HR",
  technical: "Technical",
  dsa: "DSA",
  "system-design": "System Design",
};

export const VOICE_PERSONAS: readonly VoicePersona[] = [
  {
    id: "aura-2-thalia-en",
    name: "Alice",
    gender: "feminine",
    accent: "American",
    role: "hr",
    specialties: ["hr"],
    trait: "Warm HR",
    personality:
      "Friendly, confident and encouraging HR interviewer who makes candidates feel comfortable.",
    previewText:
      "Hello! I'm Alice. I'll be conducting today's interview. Let's begin whenever you're ready.",
    orbStyle: "dot-matrix",
    palette: { primary: "#4ade80", secondary: "#2f9a5c" },
  },
  {
    id: "aura-2-delia-en",
    name: "Kavya",
    gender: "feminine",
    accent: "American",
    role: "mentor",
    specialties: ["hr"],
    trait: "Sweet & Encouraging",
    personality:
      "Sweet, empathetic mentor focused on easing interview anxiety and helping you shine.",
    previewText: "Hello! I'm Kavya. Take a deep breath and answer confidently. You've got this.",
    orbStyle: "particle-nebula",
    palette: { primary: "#34d399", secondary: "#2dd4bf" },
  },
  {
    id: "aura-2-athena-en",
    name: "Meera",
    gender: "feminine",
    accent: "American",
    role: "hr",
    specialties: ["hr", "technical", "dsa", "system-design"],
    trait: "Strict Bar-Raiser",
    personality:
      "Poised, exacting bar-raiser who cuts through vague claims and pushes for concrete metrics.",
    previewText:
      "Hello, I'm Meera. I'd like to understand your experience through thoughtful conversation.",
    orbStyle: "prism-core",
    palette: { primary: "#a78bfa", secondary: "#f6c453" },
  },
  {
    id: "aura-2-draco-en",
    name: "Arjun",
    gender: "masculine",
    accent: "British",
    role: "technical",
    specialties: ["technical", "system-design"],
    trait: "Strict Architect",
    personality: "Strict senior architect who drills scalability, failure modes and fundamentals.",
    previewText:
      "Good day. I'm Arjun. Let's have a professional discussion about your technical expertise.",
    orbStyle: "solar-ember",
    palette: { primary: "#f97316", secondary: "#38bdf8" },
  },
  {
    id: "aura-2-pluto-en",
    name: "Kabir",
    gender: "masculine",
    accent: "American",
    role: "technical",
    specialties: ["technical", "dsa", "system-design"],
    trait: "Blunt Veteran",
    personality:
      "Skeptical, no-fluff staff engineer who challenges buzzwords and tests production battle scars.",
    previewText: "Hi! I'm Kabir. Today I'll evaluate your software engineering fundamentals.",
    orbStyle: "crystal-shard",
    palette: { primary: "#fb7185", secondary: "#f59e0b" },
  },
  {
    id: "aura-2-orion-en",
    name: "Rohan",
    gender: "masculine",
    accent: "American",
    role: "technical",
    specialties: ["technical", "dsa"],
    trait: "Calm & Logical",
    personality:
      "Logical, calm and analytical interviewer focused on step-by-step problem solving.",
    previewText: "Welcome! I'm Rohan. Let's work through this technical interview step by step.",
    orbStyle: "acoustic-rings",
    palette: { primary: "#38bdf8", secondary: "#818cf8" },
  },
  {
    id: "aura-2-arcas-en",
    name: "Arcas",
    gender: "masculine",
    accent: "American",
    role: "mentor",
    specialties: ["hr"],
    trait: "Patient Mentor",
    personality: "Patient mentor who gives calm guidance, gentle nudges and steady confidence.",
    previewText: "Hi! I'm Arcas. Relax and answer naturally. I'm here to help you practice.",
    orbStyle: "halo-glass",
    palette: { primary: "#4ade80", secondary: "#a7f3d0" },
  },
  {
    id: "aura-2-aurora-en",
    name: "Anaya",
    gender: "feminine",
    accent: "American",
    role: "mentor",
    specialties: ["hr"],
    trait: "Upbeat Coach",
    personality:
      "Positive, energetic coach who motivates candidates while sharpening communication.",
    previewText: "Hi! I'm Anaya. Let's make this mock interview engaging and enjoyable.",
    orbStyle: "wave-bloom",
    palette: { primary: "#f472b6", secondary: "#a78bfa" },
  },
  {
    id: "aura-2-hyperion-en",
    name: "Hyperion",
    gender: "masculine",
    accent: "Australian",
    role: "technical",
    specialties: ["technical", "dsa", "system-design"],
    trait: "Curious Lead",
    personality:
      "Empathetic technical interviewer who values real reasoning over memorized trivia.",
    previewText: "Hi! I'm Hyperion. Let's evaluate your problem-solving skills together.",
    orbStyle: "orbital-swirl",
    palette: { primary: "#2dd4bf", secondary: "#38bdf8" },
  },
  {
    id: "aura-2-juno-en",
    name: "Juno",
    gender: "feminine",
    accent: "American",
    role: "hr",
    specialties: ["hr"],
    trait: "Engaging HR",
    personality: "Conversational HR interviewer who evaluates communication, teamwork and clarity.",
    previewText: "Welcome! I'm Juno. Let's have an interactive interview session today.",
    orbStyle: "ribbon-flow",
    palette: { primary: "#38bdf8", secondary: "#4ade80" },
  },
  {
    id: "aura-2-ophelia-en",
    name: "Ophelia",
    gender: "feminine",
    accent: "American",
    role: "hr",
    specialties: ["hr"],
    trait: "Sharp & Crisp",
    personality: "Direct, sharp interviewer who keeps a brisk pace and rewards concise answers.",
    previewText: "Hello! I'm Ophelia. Let's begin with a few questions about yourself.",
    orbStyle: "eclipse-ring",
    palette: { primary: "#fb7185", secondary: "#a78bfa" },
  },
  {
    id: "aura-2-vesta-en",
    name: "Isha",
    gender: "feminine",
    accent: "American",
    role: "mentor",
    specialties: ["hr", "technical", "dsa"],
    trait: "Calm Coach",
    personality: "Supportive AI coach who keeps a steady pace and provides constructive feedback.",
    previewText:
      "Hello! I'm Isha. I'll guide you through today's interview and provide helpful feedback afterward.",
    orbStyle: "monsoon-ripple",
    palette: { primary: "#14b8a6", secondary: "#f97316" },
  },
  {
    id: "aura-2-andromeda-en",
    name: "Andromeda",
    gender: "feminine",
    accent: "American",
    role: "mentor",
    specialties: ["hr"],
    trait: "Expressive & Relaxed",
    personality:
      "Relaxed, expressive interviewer who helps candidates feel at ease while drawing out clear examples.",
    previewText: "Hi, I'm Andromeda. Let's have a relaxed conversation about your experience.",
    orbStyle: "aurora-liquid",
    palette: { primary: "#34d399", secondary: "#f6c453" },
  },
  {
    id: "aura-2-aries-en",
    name: "Aries",
    gender: "masculine",
    accent: "American",
    role: "technical",
    specialties: ["technical", "dsa", "system-design"],
    trait: "Warm & Energetic",
    personality:
      "Warm technical interviewer who keeps the conversation energetic and probes practical engineering decisions.",
    previewText: "Hi, I'm Aries. Let's talk through your engineering experience and decisions.",
    orbStyle: "pulse-grid",
    palette: { primary: "#a78bfa", secondary: "#34d399" },
  },
];

export function getPersona(voiceId?: string | null): VoicePersona {
  if (voiceId) {
    const match = VOICE_PERSONAS.find((p) => p.id === voiceId);
    if (match) return match;
  }
  return VOICE_PERSONAS[0]!;
}

export function readPreferredVoice(): string {
  const saved = safeStorage.get(VOICE_STORAGE_KEY);
  return saved && VOICE_PERSONAS.some((p) => p.id === saved) ? saved : DEFAULT_VOICE_ID;
}

export function setPreferredVoice(voiceId: string): void {
  const valid = getPersona(voiceId).id;
  safeStorage.set(VOICE_STORAGE_KEY, valid);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(VOICE_CHANGE_EVENT));
  }
}

function subscribeVoice(onChange: () => void) {
  if (typeof window === "undefined") return () => undefined;
  window.addEventListener(VOICE_CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(VOICE_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function usePreferredVoice(): string {
  return useSyncExternalStore(subscribeVoice, readPreferredVoice, () => DEFAULT_VOICE_ID);
}
