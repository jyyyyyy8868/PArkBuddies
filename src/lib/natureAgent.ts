// Nature agent — retrieval layer over the nature knowledge base (natureKB).
// Scores user input against entry keywords (longer keyword = higher weight)
// and returns the best match when confident enough. Instant and offline.
// Language-aware: in English mode it also matches against keywordsEn and
// serves answerEn/factsEn (falling back to the Chinese originals if missing).
import { KB_ENTRIES } from "./natureKB";
import { currentLang } from "@/store/useLangStore";

const OPENERS_ZH = ["好问题！", "这个我知道～", "嘿嘿，说到这个——", "来，听我讲 🌿", ""];
const OPENERS_EN = ["Great question!", "Oh, I know this one~", "Hehe, now that you mention it—", "Come, let me tell you 🌿", ""];

const MIN_SCORE = 2;

// Remember the last served entry so repeat questions get deep-dive facts
// instead of the same verbatim answer (scientist-style follow-ups).
let lastEntryId: string | null = null;

/** Look up the user's question in the nature knowledge base.
 *  Returns a formatted answer in the current language, or null when nothing
 *  matches confidently. */
export function knowledgeLookup(text: string): string | null {
  const t = text.toLowerCase();
  const en = currentLang() === "en";
  let bestScore = 0;
  let best: (typeof KB_ENTRIES)[number] | null = null;

  for (const entry of KB_ENTRIES) {
    let score = 0;
    // In English mode match against both languages' keywords; Chinese mode
    // keeps the original Chinese-only matching.
    const keywordLists =
      en && entry.keywordsEn ? [entry.keywords, entry.keywordsEn] : [entry.keywords];
    for (const kws of keywordLists) {
      for (const kw of kws) {
        if (t.includes(kw.toLowerCase())) {
          // Longer keyword = more specific hit = higher weight
          score += kw.length + 1;
        }
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  if (!best || bestScore < MIN_SCORE) return null;

  // Same topic asked again? Offer a fresh deep-dive fact instead of repeating.
  if (best.id === lastEntryId) {
    const facts = en ? best.factsEn ?? best.facts : best.facts;
    if (facts?.length) {
      const fact = facts[Math.floor(Math.random() * facts.length)];
      return en ? `One more angle on that 🌿 ${fact}` : `换个角度再讲一个 🌿 ${fact}`;
    }
    return null; // no extra facts — let the AI companion take over
  }
  lastEntryId = best.id;

  const openers = en ? OPENERS_EN : OPENERS_ZH;
  const opener = openers[Math.floor(Math.random() * openers.length)];
  const answer = en ? best.answerEn ?? best.answer : best.answer;
  return opener ? `${opener}${answer}` : answer;
}
