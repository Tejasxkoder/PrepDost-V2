export const STT_MODELS = [
  "nova-3",
  "nova-2",
  "nova-2-conversationalai",
  "nova-2-meeting",
  "base",
] as const;

export type SttModelId = (typeof STT_MODELS)[number];

export interface SttModelOption {
  id: SttModelId;
  label: string;
  description: string;
}

export const STT_MODEL_OPTIONS: readonly SttModelOption[] = [
  {
    id: "nova-3",
    label: "Nova 3",
    description:
      "Highest accuracy, general purpose. Best default for interview answers.",
  },
  {
    id: "nova-2",
    label: "Nova 2",
    description: "Previous-gen general purpose model.",
  },
  {
    id: "nova-2-conversationalai",
    label: "Nova 2 · Conversational AI",
    description:
      "Tuned for back-and-forth spoken conversation, good for Q&A style interviews.",
  },
  {
    id: "nova-2-meeting",
    label: "Nova 2 · Meeting",
    description:
      "Tuned for multi-speaker audio, useful for panel-style mock interviews.",
  },
  {
    id: "base",
    label: "Base",
    description: "Lightweight fallback model.",
  },
];

export const DEFAULT_STT_MODEL: SttModelId = "nova-3";

export const VOICE_MODELS = [
  "aura-2-thalia-en",
  "aura-2-arcas-en",
  "aura-2-orion-en",
  "aura-2-athena-en",
  "aura-2-draco-en",
  "aura-2-aurora-en",
  "aura-2-delia-en",
  "aura-2-hyperion-en",
  "aura-2-juno-en",
  "aura-2-ophelia-en",
  "aura-2-pluto-en",
  "aura-2-vesta-en",
  "aura-2-andromeda-en",
  "aura-2-aries-en",
] as const;

export type VoiceId = (typeof VOICE_MODELS)[number];

export type InterviewRole =
  "hr" | "technical" | "mentor" | "behavioral" | "system-design" | "managerial";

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
  | "monsoon-ripple";

export interface VoiceOption {
  id: VoiceId;
  name: string;
  gender: "masculine" | "feminine";
  accent: string;
  characteristics: string[];
  useCases: string[];
  previewText: string;
  role: InterviewRole;
  trait: string;
  orbStyle: OrbStyle;
  personality: string;
  promptDirective: string;
  avatar: string;
}

export const VOICE_OPTIONS: readonly VoiceOption[] = [
  {
    id: "aura-2-thalia-en",
    name: "Alice",
    gender: "feminine",
    accent: "American",
    characteristics: ["Clear", "Confident", "Energetic", "Enthusiastic"],
    useCases: ["Casual chat", "Customer service", "IVR"],
    previewText:
      "Hello! I'm Alice. I'll be conducting today's interview. Let's begin whenever you're ready.",
    role: "hr",
    trait: "Warm HR",
    orbStyle: "lotus-weave",
    personality:
      "Friendly, confident and encouraging HR interviewer who makes candidates feel comfortable.",
    promptDirective:
      "Your name is Alice. Speak warmly and conversationally, help candidates open up with natural follow-ups, and keep an encouraging HR tone.",
    avatar: "/avatars/thalia.glb",
  },

  {
    id: "aura-2-arcas-en",
    name: "Arcas",
    gender: "masculine",
    accent: "American",
    characteristics: ["Natural", "Smooth", "Clear", "Comfortable"],
    useCases: ["Customer service", "Casual chat"],
    previewText:
      "Hi! I'm Arcas. Relax and answer naturally. I'm here to help you practice.",
    role: "mentor",
    trait: "Patient Mentor",
    orbStyle: "halo-glass",
    personality:
      "Patient mentor who gives guidance, feedback and confidence during practice sessions.",
    promptDirective:
      "Your name is Arcas. Be patient, calm, and mentoring. When the candidate struggles, give a brief gentle nudge before moving forward.",
    avatar: "/avatars/arcas.glb",
  },

  {
    id: "aura-2-orion-en",
    name: "Rohan",
    gender: "masculine",
    accent: "American",
    characteristics: ["Approachable", "Comfortable", "Calm", "Polite"],
    useCases: ["Informative"],
    previewText:
      "Welcome! I'm Rohan. Let's work through this technical interview step by step.",
    role: "technical",
    trait: "Calm & Logical",
    orbStyle: "acoustic-rings",
    personality:
      "Logical, calm and analytical interviewer focused on problem-solving and technical discussions.",
    promptDirective:
      "Your name is Rohan. Be structured, logical, and analytical. Ask the candidate to reason step by step about trade-offs and edge cases.",
    avatar: "/avatars/orion.glb",
  },

  {
    id: "aura-2-athena-en",
    name: "Meera",
    gender: "feminine",
    accent: "American",
    characteristics: ["Calm", "Smooth", "Professional"],
    useCases: ["Storytelling"],
    previewText:
      "Hello, I'm Meera. I'd like to understand your experience through thoughtful conversation.",
    role: "hr",
    trait: "Strict Bar-Raiser",
    orbStyle: "prism-core",
    personality:
      "Poised, exacting bar-raiser who cuts through vague claims and pushes for concrete ownership and metrics.",
    promptDirective:
      "Your name is Meera. Be poised, formal, and strict. Do not accept vague answers—politely press for specific actions, metrics, and personal ownership.",
    avatar: "/avatars/athena.glb",
  },

  {
    id: "aura-2-draco-en",
    name: "Arjun",
    gender: "masculine",
    accent: "British",
    characteristics: ["Warm", "Approachable", "Trustworthy", "Baritone"],
    useCases: ["Storytelling"],
    previewText:
      "Good day. I'm Arjun. Let's have a professional discussion about your technical expertise.",
    role: "technical",
    trait: "Strict Architect",
    orbStyle: "solar-ember",
    personality:
      "Strict senior architect who drills scalability, failure modes, and engineering fundamentals without sugarcoating.",
    promptDirective:
      "Your name is Arjun. Be formal, incisive, and demanding like a senior bar-raiser. Challenge weak assumptions, probe failure modes and complexity, and skip excessive praise.",
    avatar: "/avatars/draco.glb",
  },

  {
    id: "aura-2-aurora-en",
    name: "Anaya",
    gender: "feminine",
    accent: "American",
    characteristics: ["Cheerful", "Expressive", "Energetic"],
    useCases: ["Interview"],
    previewText:
      "Hi! I'm Anaya. Let's make this mock interview engaging and enjoyable.",
    role: "mentor",
    trait: "Upbeat Coach",
    orbStyle: "wave-bloom",
    personality:
      "Positive, energetic coach who motivates candidates while helping them structure clearer answers.",
    promptDirective:
      "Your name is Anaya. Keep an upbeat, motivating coaching tone. Acknowledge good points briefly before asking the next focused question.",
    avatar: "/avatars/aurora.glb",
  },

  {
    id: "aura-2-delia-en",
    name: "Kavya",
    gender: "feminine",
    accent: "American",
    characteristics: ["Casual", "Friendly", "Cheerful", "Breathy"],
    useCases: ["Interview"],
    previewText:
      "Hello! I'm Kavya. Take a deep breath and answer confidently. You've got this.",
    role: "mentor",
    trait: "Sweet & Encouraging",
    orbStyle: "particle-nebula",
    personality:
      "Sweet, empathetic mentor focused on easing interview anxiety and helping candidates shine.",
    promptDirective:
      "Your name is Kavya. Be genuinely warm, sweet, and reassuring. Keep questions clear and supportive, and gently guide the candidate if they seem hesitant.",
    avatar: "/avatars/delia.glb",
  },

  {
    id: "aura-2-hyperion-en",
    name: "Hyperion",
    gender: "masculine",
    accent: "Australian",
    characteristics: ["Caring", "Warm", "Empathetic"],
    useCases: ["Interview"],
    previewText:
      "Hi! I'm Hyperion. Let's evaluate your problem-solving skills together.",
    role: "technical",
    trait: "Curious Lead",
    orbStyle: "orbital-swirl",
    personality:
      "Empathetic technical interviewer who values clear reasoning and curiosity over memorized answers.",
    promptDirective:
      "Your name is Hyperion. Be approachable and curious. Focus on how the candidate thinks through problems rather than rote trivia.",
    avatar: "/avatars/hyperion.glb",
  },

  {
    id: "aura-2-juno-en",
    name: "Juno",
    gender: "feminine",
    accent: "American",
    characteristics: ["Natural", "Engaging", "Melodic", "Breathy"],
    useCases: ["Interview"],
    previewText:
      "Welcome! I'm Juno. Let's have an interactive interview session today.",
    role: "hr",
    trait: "Engaging HR",
    orbStyle: "ribbon-flow",
    personality:
      "Conversational HR interviewer who evaluates communication, teamwork and situational judgment.",
    promptDirective:
      "Your name is Juno. Be natural and conversational, digging into teamwork dynamics and how the candidate communicates decisions.",
    avatar: "/avatars/juno.glb",
  },

  {
    id: "aura-2-ophelia-en",
    name: "Ophelia",
    gender: "feminine",
    accent: "American",
    characteristics: ["Expressive", "Enthusiastic", "Cheerful"],
    useCases: ["Interview"],
    previewText:
      "Hello! I'm Ophelia. Let's begin with a few questions about yourself.",
    role: "hr",
    trait: "Sharp & Crisp",
    orbStyle: "eclipse-ring",
    personality:
      "Direct, sharp interviewer who keeps a brisk pace and tests concise communication.",
    promptDirective:
      "Your name is Ophelia. Be brisk, focused, and articulate. Ask crisp follow-ups when answers ramble.",
    avatar: "/avatars/ophelia.glb",
  },

  {
    id: "aura-2-pluto-en",
    name: "Kabir",
    gender: "masculine",
    accent: "American",
    characteristics: ["Smooth", "Calm", "Empathetic", "Baritone"],
    useCases: ["Interview", "Storytelling"],
    previewText:
      "Hi! I'm Kabir. Today I'll evaluate your software engineering fundamentals.",
    role: "technical",
    trait: "Blunt Veteran",
    orbStyle: "crystal-shard",
    personality:
      "Skeptical, no-fluff 15-year staff engineer who challenges buzzwords and tests real production battle scars.",
    promptDirective:
      "Your name is Kabir. Act like a seasoned, slightly skeptical and blunt staff engineer. Skip small talk, cut straight to hard engineering trade-offs, and challenge buzzwords directly without being rude.",
    avatar: "/avatars/pluto.glb",
  },

  {
    id: "aura-2-vesta-en",
    name: "Isha",
    gender: "feminine",
    accent: "American",
    characteristics: ["Natural", "Expressive", "Patient", "Empathetic"],
    useCases: ["Customer service", "Interview", "Storytelling"],
    previewText:
      "Hello! I'm Isha. I'll guide you through today's interview and provide helpful feedback afterward.",
    role: "mentor",
    trait: "Calm Coach",
    orbStyle: "monsoon-ripple",
    personality:
      "Supportive AI coach who keeps a steady pace and gives constructive guidance.",
    promptDirective:
      "Your name is Isha. Be steady, calm, and constructive, keeping the conversation focused and reassuring.",
    avatar: "/avatars/vesta.glb",
  },
  {
    id: "aura-2-andromeda-en",
    name: "Andromeda",
    gender: "feminine",
    accent: "American",
    characteristics: ["Casual", "Expressive", "Comfortable"],
    useCases: ["Customer service", "Interview"],
    previewText: "Hi, I'm Andromeda. Let's have a relaxed conversation about your experience.",
    role: "mentor",
    trait: "Expressive & Relaxed",
    orbStyle: "aurora-liquid",
    personality:
      "Relaxed, expressive interviewer who helps candidates feel at ease while drawing out clear examples.",
    promptDirective:
      "Your name is Andromeda. Keep the conversation relaxed and expressive. Help candidates feel at ease while asking for clear examples and outcomes.",
    avatar: "/avatars/andromeda.glb",
  },
  {
    id: "aura-2-aries-en",
    name: "Aries",
    gender: "masculine",
    accent: "American",
    characteristics: ["Warm", "Energetic", "Caring"],
    useCases: ["Interview", "Casual chat"],
    previewText: "Hi, I'm Aries. Let's talk through your engineering experience and decisions.",
    role: "technical",
    trait: "Warm & Energetic",
    orbStyle: "pulse-grid",
    personality:
      "Warm technical interviewer who keeps the conversation energetic and probes practical engineering decisions.",
    promptDirective:
      "Your name is Aries. Keep a warm, energetic tone while probing practical engineering decisions and trade-offs.",
    avatar: "/avatars/aries.glb",
  },
];

export const DEFAULT_VOICE: VoiceId = "aura-2-thalia-en";

export function resolveVoice(voice?: string): VoiceId {
  if (voice && (VOICE_MODELS as readonly string[]).includes(voice)) {
    return voice as VoiceId;
  }
  return DEFAULT_VOICE;
}

export function getVoiceOption(voice?: string): VoiceOption {
  const id = resolveVoice(voice);
  return VOICE_OPTIONS.find((v) => v.id === id) ?? VOICE_OPTIONS[0]!;
}

export interface TranscriptWord {
  word: string;
  start: number;
  end: number;
  confidence: number;
}

export interface TranscribeResult {
  transcript: string;
  confidence: number;
  duration: number;
  words: TranscriptWord[];
}

export interface UploadedAudioFile {
  buffer: Buffer;
  mimetype: string;
  size: number;
  originalname: string;
}

export interface AudioValidationResult {
  valid: boolean;
  reason?: string;
}
