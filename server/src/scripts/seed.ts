import dotenv from "dotenv"

dotenv.config()

import mongoose from "mongoose"
import { ProblemModel } from "../models/problem.model.js"
import { SEED_PROBLEMS } from "../scripts/problems.data.js"

/**
 * Upserts in-browser runnable DSA problems by slug and removes any legacy
 * external-only entries, so it is safe to run repeatedly. Usage: `npm run seed`
 */
const run = async (): Promise<void> => {
  const uri = process.env.MONGODB_URI
  if (!uri) throw new Error("MONGODB_URI is not set")

  await mongoose.connect(uri, { dbName: "prepdost" })

  const removed = await ProblemModel.deleteMany({ externalUrl: { $exists: true } })

  let created = 0
  let updated = 0

  for (const problem of SEED_PROBLEMS) {
    const result = await ProblemModel.updateOne(
      { slug: problem.slug },
      {
        $set: { ...problem, isActive: true },
        $unset: { externalUrl: "" },
        $setOnInsert: { solvedCount: 0, attemptCount: 0 },
      },
      { upsert: true }
    )
    if (result.upsertedCount) created++
    else updated++
  }

  console.log(
    `Seeded ${SEED_PROBLEMS.length} runnable problems (${created} new, ${updated} updated, ${removed.deletedCount} external removed)`
  )
  await mongoose.disconnect()
}

run().catch(async (error) => {
  console.error("Seed failed:", error instanceof Error ? error.message : error)
  await mongoose.disconnect().catch(() => undefined)
  process.exit(1)
})
