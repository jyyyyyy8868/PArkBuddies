// Nature agent — retrieval layer over the nature knowledge base (natureKB).
// Scores user input against entry keywords (longer keyword = higher weight)
// and returns the best match when confident enough. Instant and offline.
import { KB_ENTRIES } from "./natureKB";

const OPENERS = ["好问题！", "这个我知道～", "嘿嘿，说到这个——", "来，听我讲 🌿", ""];

const MIN_SCORE = 2;

/** Look up the user's question in the nature knowledge base.
 *  Returns a formatted answer, or null when nothing matches confidently. */
export function knowledgeLookup(text: string): string | null {
  const t = text.toLowerCase();
  let bestScore = 0;
  let bestAnswer = "";

  for (const entry of KB_ENTRIES) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (t.includes(kw.toLowerCase())) {
        // Longer keyword = more specific hit = higher weight
        score += kw.length + 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestAnswer = entry.answer;
    }
  }

  if (bestScore < MIN_SCORE) return null;
  const opener = OPENERS[Math.floor(Math.random() * OPENERS.length)];
  return opener ? `${opener}${bestAnswer}` : bestAnswer;
}
