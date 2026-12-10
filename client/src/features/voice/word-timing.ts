/**
 * Start position (0–1) of each word in a spoken line, weighted by word length so the
 * caption highlight and the orb's per-word pulse agree on where each word begins.
 */
export function wordStartFractions(words: readonly string[]): number[] {
  const weights = words.map((word) => Math.max(1, word.replace(/[^\p{L}\p{N}]/gu, "").length));
  const total = weights.reduce((sum, weight) => sum + weight, 0) || 1;
  const starts: number[] = [];
  let cursor = 0;
  for (let i = 0; i < weights.length; i++) {
    starts.push(cursor / total);
    cursor += weights[i]!;
  }
  return starts;
}
