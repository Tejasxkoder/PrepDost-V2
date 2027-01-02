import dotenv from "dotenv"
dotenv.config()

import fs from "node:fs"
import path from "node:path"
import { execFileSync } from "node:child_process"
import { fileURLToPath } from "node:url"
import OpenAI from "openai"
import { SEED_PROBLEMS, type SeedProblem } from "./problems.data.js"
import { COMPANY_PROBLEMS, type ExternalSeedProblem } from "./company-problems.data.js"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PROBLEMS_FILE = path.join(__dirname, "problems.data.ts")
const COMPANY_FILE = path.join(__dirname, "company-problems.data.ts")

const FREE_MODELS = [
  "google/gemma-4-31b-it:free",
  "google/gemma-4-26b-a4b-it:free",
  "nvidia/nemotron-3-ultra-550b-a55b:free",
  "z-ai/glm-5.3:free",
]

interface Args {
  limit: number
  delayMs: number
  model: string
}

function parseArgs(): Args {
  const argv = process.argv.slice(2)
  const get = (prefix: string) => argv.find((a) => a.startsWith(prefix))?.slice(prefix.length)
  return {
    limit: Number(get("--limit=") ?? "320"),
    delayMs: Number(get("--delay=") ?? "4000"),
    model: get("--model=") ?? process.env.OPENROUTER_GENERATE_MODEL ?? FREE_MODELS[0],
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

function runRefJs(refCode: string, stdin: string): string {
  // Run reference solution in an isolated Node child process with a strict 2s timeout.
  const wrapped = `${refCode}\n`
  const out = execFileSync(process.execPath, ["-e", wrapped], {
    input: stdin,
    encoding: "utf8",
    timeout: 2000,
    maxBuffer: 1024 * 1024,
  })
  return out.replace(/\r\n/g, "\n")
}

function extractJson(raw: string): Record<string, unknown> {
  const trimmed = raw.trim()
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i)
  const body = fenced ? fenced[1].trim() : trimmed
  return JSON.parse(body) as Record<string, unknown>
}

function saveProblems(seed: SeedProblem[], company: ExternalSeedProblem[]): void {
  const seedContent = `// Generated from verified reference solutions — expected outputs are computed, not typed by hand.
// Company tags are synced from liquidslr/leetcode-company-wise-problems (FAANG, WITCH & actively hiring companies).
// Re-seeding is safe: problems are upserted by slug.

export interface SeedProblem {
  title: string
  slug: string
  difficulty: "easy" | "medium" | "hard"
  tags: string[]
  companies: string[]
  description: string
  examples: { input: string; output: string; explanation?: string }[]
  testCases: { input: string; expectedOutput: string; isHidden: boolean }[]
  hints: string[]
  solution: string
  starterCode: { javascript: string; python: string; java: string; cpp: string }
}

export const SEED_PROBLEMS: SeedProblem[] = ${JSON.stringify(seed, null, 2)}
`
  const companyContent = `// Generated from liquidslr/leetcode-company-wise-problems (85+ FAANG, WITCH & actively hiring companies).
// Re-seeding is safe: problems are upserted by slug.

export interface ExternalSeedProblem {
  title: string
  slug: string
  difficulty: "easy" | "medium" | "hard"
  tags: string[]
  companies: string[]
  description: string
  externalUrl: string
}

export const COMPANY_PROBLEMS: ExternalSeedProblem[] = ${JSON.stringify(company, null, 2)}
`
  fs.writeFileSync(PROBLEMS_FILE, seedContent, "utf8")
  fs.writeFileSync(COMPANY_FILE, companyContent, "utf8")
}

async function generateOne(
  client: OpenAI,
  model: string,
  target: ExternalSeedProblem
): Promise<SeedProblem | null> {
  const prompt = `Create a Judge0-compatible coding problem for "${target.title}" (difficulty: ${target.difficulty}, slug: ${target.slug}).
Return ONLY valid JSON with these exact keys:
{
  "description": "Clear problem statement with constraints, stdin format, stdout format. For trees/linked-lists use level-order or array representation in stdin/stdout.",
  "examples": [{"input": "...", "output": "...", "explanation": "..."}],
  "inputs": [{"input": "raw stdin ending with \\n", "isHidden": false}, ... (3 visible + 3 hidden = 6 total)],
  "refJs": "Complete standalone Node.js script that reads stdin via require('fs').readFileSync(0,'utf8') and prints exact stdout via console.log(...). Must solve the problem 100% accurately.",
  "hints": ["hint 1", "hint 2"],
  "solution": "Short complexity & approach summary.",
  "starterCode": {
    "javascript": "function solve(...) {\\n  // Write your solution here\\n}\\n// --- input handling: you don't need to change anything below ---\\n...",
    "python": "import sys\\ndef solve(...):\\n    pass\\n# --- input handling: you don't need to change anything below ---\\n...",
    "java": "import java.util.*;\\npublic class Main {\\n    static ... solve(...) { ... }\\n    public static void main(String[] args) { ... }\\n}",
    "cpp": "#include <bits/stdc++.h>\\nusing namespace std;\\n... solve(...) { ... }\\nint main() { ... }"
  }
}`

  const res = await client.chat.completions.create({
    model,
    temperature: 0.2,
    messages: [
      {
        role: "system",
        content:
          "You are a competitive programming problem author. Output strictly valid JSON only, no markdown commentary.",
      },
      { role: "user", content: prompt },
    ],
  })

  const content = res.choices[0]?.message?.content
  if (!content) return null

  const data = extractJson(content)
  const refJs = String(data.refJs ?? "")
  const rawInputs = Array.isArray(data.inputs) ? data.inputs : []
  if (!refJs || rawInputs.length < 4) return null

  const testCases: SeedProblem["testCases"] = []
  for (const item of rawInputs) {
    const rec = item as { input?: unknown; isHidden?: unknown }
    const input = String(rec.input ?? "")
    if (!input) return null
    const expectedOutput = runRefJs(refJs, input)
    if (!expectedOutput.trim()) return null
    testCases.push({
      input: input.endsWith("\n") ? input : `${input}\n`,
      expectedOutput: expectedOutput.endsWith("\n") ? expectedOutput : `${expectedOutput}\n`,
      isHidden: Boolean(rec.isHidden),
    })
  }

  const starter = (data.starterCode ?? {}) as Record<string, unknown>
  if (!starter.javascript || !starter.python || !starter.java || !starter.cpp) return null

  return {
    title: target.title,
    slug: target.slug,
    difficulty: target.difficulty,
    tags: target.tags,
    companies: target.companies,
    description: String(data.description ?? target.description),
    examples: Array.isArray(data.examples)
      ? (data.examples as SeedProblem["examples"]).slice(0, 3)
      : [],
    testCases,
    hints: Array.isArray(data.hints) ? data.hints.map(String) : [],
    solution: String(data.solution ?? ""),
    starterCode: {
      javascript: String(starter.javascript),
      python: String(starter.python),
      java: String(starter.java),
      cpp: String(starter.cpp),
    },
  }
}

async function run(): Promise<void> {
  const apiKey = process.env.OPENROUTER_API_KEY
  if (!apiKey) throw new Error("OPENROUTER_API_KEY is not set in server/.env")

  const { limit, delayMs, model } = parseArgs()
  const client = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey,
    defaultHeaders: { "HTTP-Referer": "https://prepdost.dev", "X-Title": "PrepDost Seeder" },
  })

  const seed = [...SEED_PROBLEMS]
  const seen = new Set(seed.map((p) => p.slug))
  let remaining = COMPANY_PROBLEMS.filter((p) => !seen.has(p.slug))
  const toProcess = remaining.slice(0, limit)

  console.log(
    `Generating up to ${toProcess.length} problems using ${model} (delay ${delayMs}ms)...`
  )

  const models = [model, ...FREE_MODELS.filter((m) => m !== model)]
  let added = 0
  let failed = 0

  for (let i = 0; i < toProcess.length; i++) {
    const target = toProcess[i]
    let problem: SeedProblem | null = null

    for (let attempt = 0; attempt < models.length; attempt++) {
      const m = models[attempt]
      try {
        problem = await generateOne(client, m, target)
        if (problem) break
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        const waitMs = msg.includes("429") ? 15000 * (attempt + 1) : 5000
        console.warn(`[${i + 1}/${toProcess.length}] ${target.slug} (${m}) retry: ${msg}`)
        await sleep(waitMs)
      }
    }

    if (problem) {
      seed.push(problem)
      seen.add(problem.slug)
      remaining = remaining.filter((p) => p.slug !== problem!.slug)
      saveProblems(seed, remaining)
      added++
      console.log(
        `[${i + 1}/${toProcess.length}] ✓ ${problem.slug} (${problem.testCases.length} verified tests) — total runnable: ${seed.length}`
      )
    } else {
      failed++
      console.warn(`[${i + 1}/${toProcess.length}] ✗ skipped ${target.slug} (verification failed)`)
    }

    if (i < toProcess.length - 1) await sleep(delayMs)
  }

  console.log(`Done. Added: ${added}, Skipped: ${failed}, Total runnable: ${seed.length}`)
}

run().catch((err) => {
  console.error("Generator failed:", err instanceof Error ? err.message : err)
  process.exit(1)
})
