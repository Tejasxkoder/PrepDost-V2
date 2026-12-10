/** Shared copy and demo data for the public landing page. Section headings sit next to their markup. */

export const SEO = {
  title: "PrepDost — Mock interviews that talk back",
  description:
    "Practise with an AI interviewer you can speak to, solve DSA problems in a real editor, and get a scored report after every session.",
  ogDescription:
    "AI mock interviews, voice practice, a real code editor and company-wise prep in one place.",
} as const;

export const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#voice", label: "Voice" },
  { href: "#how", label: "How it works" },
  { href: "#built", label: "Under the hood" },
  { href: "#faq", label: "FAQ" },
] as const;

export const STACK = ["Next.js", "Express", "MongoDB", "Deepgram", "OpenRouter", "Judge0"] as const;

/** Bar heights (0–1) for the 22-bar voice waveform. */
export const WAVE_HEIGHTS = [
  0.3, 0.52, 0.74, 0.4, 0.88, 0.58, 0.34, 0.7, 0.96, 0.46, 0.64, 0.28, 0.78, 0.5, 0.38, 0.6, 0.84,
  0.44, 0.66, 0.32, 0.72, 0.54,
] as const;

/* ───────── Features ───────── */

export type FeatureKey = "chat" | "dashboard" | "code" | "company";

export const FEATURES: readonly {
  key: FeatureKey;
  eyebrow: string;
  title: string;
  text: string;
}[] = [
  {
    key: "chat",
    eyebrow: "01 · TEXT INTERVIEW",
    title: "An interviewer that follows up.",
    text: "Pick a type, company and difficulty. The AI asks, reacts to your answers and wraps up after 10 messages, then scores the session.",
  },
  {
    key: "dashboard",
    eyebrow: "02 · DASHBOARD",
    title: "A dashboard that keeps score.",
    text: "Streak, DSA progress, recent interviews and an activity feed. Link GitHub and LeetCode to see your heatmaps.",
  },
  {
    key: "code",
    eyebrow: "03 · DSA WORKSPACE",
    title: "Code in a real editor, judged on real tests.",
    text: "Monaco in JavaScript, Python, Java and C++. Run checks the sample tests. Submit judges every test, hidden ones included, and an AI review follows once at least half pass.",
  },
  {
    key: "company",
    eyebrow: "04 · COMPANY PREP",
    title: "Prepare for the company, not just the topic.",
    text: "Pick a company and practise the problems it is known to ask.",
  },
];

/** The scroll-reveal line, one word per span. */
export const TAGLINE: readonly (readonly string[])[] = [
  ["Rehearsed", "answers", "fall", "apart", "in", "the", "room."],
  ["Conversations", "don't."],
];
export const TAGLINE_HIGHLIGHT = "Conversations";

/* ───────── Feature demos ───────── */

export const CHAT_SAMPLE = [
  { from: "ai", text: "Tell me about a time you tracked down a bug in production." },
  { from: "me", text: "Requests were timing out. I traced it to a missing index and added it." },
  { from: "ai", text: "How did you confirm the index was the cause?" },
] as const;

export const DIFFICULTY_BARS = [
  { label: "Easy", level: "easy", width: 82 },
  { label: "Medium", level: "medium", width: 62 },
  { label: "Hard", level: "hard", width: 38 },
] as const;

export type Difficulty = "Easy" | "Medium" | "Hard";

export const COMPANY_NAMES = ["Google", "Amazon", "Meta", "Microsoft"] as const;
export type CompanyName = (typeof COMPANY_NAMES)[number];

export const COMPANIES: Record<CompanyName, readonly (readonly [string, Difficulty])[]> = {
  Google: [
    ["Two Sum", "Easy"],
    ["Container With Most Water", "Medium"],
    ["Trapping Rain Water", "Hard"],
  ],
  Amazon: [
    ["LRU Cache", "Medium"],
    ["Merge k Sorted Lists", "Hard"],
    ["Two Sum", "Easy"],
  ],
  Meta: [
    ["Valid Palindrome", "Easy"],
    ["Subarray Sum Equals K", "Medium"],
    ["Serialize and Deserialize Binary Tree", "Hard"],
  ],
  Microsoft: [
    ["Reverse Linked List", "Easy"],
    ["Longest Substring Without Repeating Characters", "Medium"],
    ["Median of Two Sorted Arrays", "Hard"],
  ],
};

/* ───────── Code demo ───────── */

export const LANGS = [
  { key: "js", label: "JS" },
  { key: "py", label: "PY" },
  { key: "java", label: "JAVA" },
  { key: "cpp", label: "C++" },
] as const;
export type LangKey = (typeof LANGS)[number]["key"];

/** tk = keyword, tn = number/type, tc = comment, tp = identifier. Plain strings are default text. */
type TokenKind = "tk" | "tn" | "tc" | "tp";
export type Token = string | readonly [kind: TokenKind, text: string];
export type CodeLine = readonly Token[];

const k = (text: string): Token => ["tk", text];
const n = (text: string): Token => ["tn", text];
const c = (text: string): Token => ["tc", text];
const p = (text: string): Token => ["tp", text];

export const CODE: Record<LangKey, readonly CodeLine[]> = {
  js: [
    [c("// O(n) · one pass")],
    [k("function"), " ", p("twoSum"), "(nums, target) {"],
    ["  ", k("const"), " seen = ", k("new"), " ", n("Map"), "();"],
    ["  ", k("for"), " (", k("let"), " i = ", n("0"), "; i < nums.length; i++) {"],
    ["    ", k("const"), " need = target - nums[i];"],
    ["    ", k("if"), " (seen.has(need)) ", k("return"), " [seen.get(need), i];"],
    ["    seen.set(nums[i], i);"],
    ["  }"],
    ["  ", k("return"), " [];"],
    ["}"],
  ],
  py: [
    [c("# O(n) · one pass")],
    [k("def"), " ", p("two_sum"), "(nums, target):"],
    ["    seen = {}"],
    ["    ", k("for"), " i, n ", k("in"), " ", n("enumerate"), "(nums):"],
    ["        need = target - n"],
    ["        ", k("if"), " need ", k("in"), " seen:"],
    ["            ", k("return"), " [seen[need], i]"],
    ["        seen[n] = i"],
    ["    ", k("return"), " []"],
  ],
  java: [
    [k("class"), " ", p("Solution"), " {"],
    ["  ", k("public int"), "[] twoSum(", k("int"), "[] nums, ", k("int"), " target) {"],
    [
      "    ",
      n("Map"),
      "<",
      n("Integer"),
      ", ",
      n("Integer"),
      "> seen = ",
      k("new"),
      " ",
      n("HashMap"),
      "<>();",
    ],
    ["    ", k("for"), " (", k("int"), " i = ", n("0"), "; i < nums.length; i++) {"],
    ["      ", k("int"), " need = target - nums[i];"],
    ["      ", k("if"), " (seen.containsKey(need))"],
    ["        ", k("return new int"), "[] {seen.get(need), i};"],
    ["      seen.put(nums[i], i);"],
    ["    }"],
    ["    ", k("return new int"), "[", n("0"), "];"],
    ["  }"],
    ["}"],
  ],
  cpp: [
    [k("class"), " ", p("Solution"), " {"],
    [k("public"), ":"],
    ["  vector<", k("int"), "> twoSum(vector<", k("int"), ">& nums, ", k("int"), " target) {"],
    ["    unordered_map<", k("int"), ", ", k("int"), "> seen;"],
    ["    ", k("for"), " (", k("int"), " i = ", n("0"), "; i < (int)nums.size(); i++) {"],
    ["      ", k("int"), " need = target - nums[i];"],
    ["      ", k("if"), " (seen.count(need)) ", k("return"), " {seen[need], i};"],
    ["      seen[nums[i]] = i;"],
    ["    }"],
    ["    ", k("return"), " {};"],
    ["  }"],
    ["};"],
  ],
};

/* ───────── Voice demo ───────── */

export type VoiceKey = "speaking" | "thinking" | "listening";

export const VOICE_STATES: readonly VoiceKey[] = ["speaking", "thinking", "listening"];

export const VOICE: Record<VoiceKey, { name: string; caption: string; hint: string }> = {
  speaking: {
    name: "Speaking",
    caption: "The interviewer is speaking",
    hint: "Speaking: the avatar glows in your accent colour while it asks its question.",
  },
  thinking: {
    name: "Thinking",
    caption: "Thinking about the next question",
    hint: "Thinking: amber while the AI reads your answer and prepares a follow-up.",
  },
  listening: {
    name: "Listening",
    caption: "Listening to you",
    hint: "Listening: rose while it waits for you. The waveform follows your microphone level.",
  },
};

export const TRANSCRIPT = [
  {
    who: "INTERVIEWER",
    text: "Let us start with something practical. How would you design a rate limiter for an API?",
  },
  {
    who: "YOU",
    text: "A token bucket per user, with the counters in Redis so every server shares them.",
  },
  { who: "INTERVIEWER", text: "Good. What happens if Redis goes down?" },
] as const;

/* ───────── Steps, under the hood, FAQ ───────── */

export const STEPS = [
  {
    num: "01",
    title: "Set it up",
    text: "Choose the interview type, the company and the difficulty. Or open a DSA problem.",
  },
  {
    num: "02",
    title: "Practise out loud",
    text: "Chat with the AI, talk to the voice interviewer, or write code and run it against the tests.",
  },
  {
    num: "03",
    title: "Review and repeat",
    text: "Read the scored report with strengths and improvements, then watch your streak and progress grow.",
  },
] as const;

export type UnderIcon = "shield" | "codes" | "check" | "box";

export const UNDER_THE_HOOD = [
  {
    icon: "shield",
    title: "Sessions stay secure",
    text: "The token lives in an httpOnly cookie, and logging out revokes it on the server.",
  },
  {
    icon: "codes",
    title: "Email codes done right",
    text: "Codes are stored hashed, expire in 10 minutes and allow 5 attempts.",
  },
  {
    icon: "check",
    title: "Hidden tests stay hidden",
    text: "Only pass or fail reaches the browser, never the input or expected output.",
  },
  {
    icon: "box",
    title: "Tested and deployable",
    text: "Client and server test suites, CI on every push, Docker images and automatic HTTPS with Caddy.",
  },
] as const satisfies readonly { icon: UnderIcon; title: string; text: string }[];

export const FAQ = [
  {
    q: "What can I practise?",
    a: "Text interviews, voice interviews, DSA problems in four languages and company-focused sets. You can switch between them without losing your streak.",
  },
  {
    q: "Which companies are covered?",
    a: "Company prep currently includes Google, Amazon, Meta and Microsoft, with the problems each is known to ask.",
  },
  {
    q: "Which languages can I code in?",
    a: "JavaScript, Python, Java and C++. Run checks the sample tests; submit judges every test, hidden ones included.",
  },
  {
    q: "How does the AI score a session?",
    a: "The interviewer asks follow-up questions, wraps up after 10 messages and returns a score with strengths and one improvement to work on next.",
  },
  {
    q: "Are my sessions and solutions private?",
    a: "Sessions live behind an httpOnly cookie, and the server revokes your token when you log out. Hidden tests only return pass or fail, never their inputs or expected outputs.",
  },
  {
    q: "Do I need to install anything?",
    a: "No. Create an account with Google or email and start in the browser.",
  },
] as const;
