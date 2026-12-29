import { CURRICULUM_TOPICS, DOUBT_KB, getTopicById } from "@/data/curriculum";
import type { DoubtEntry } from "@/types/classroom";

function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1);
}

export function resolveLocalDoubt(
  question: string,
  activeTopicId: string
): Omit<DoubtEntry, "id" | "timestamp"> {
  const tokens = tokenize(question);
  const queryLower = question.toLowerCase();

  let bestScore = -1;
  let bestKb = DOUBT_KB[0];

  for (const item of DOUBT_KB) {
    let score = 0;
    for (const kw of item.keywords) {
      if (queryLower.includes(kw.toLowerCase())) {
        score += kw.length > 4 ? 5 : 3;
      }
    }
    for (const t of tokens) {
      if (item.answer.toLowerCase().includes(t)) score += 1;
      if (item.topicTitle.toLowerCase().includes(t)) score += 1.5;
    }
    if (item.topicId === activeTopicId) {
      score += 1.2;
    }
    if (score > bestScore) {
      bestScore = score;
      bestKb = item;
    }
  }

  // Also check direct slide/formula matches if KB score is weak
  if (bestScore < 3) {
    const activeTopic = getTopicById(activeTopicId);
    let matchedTopic = activeTopic;
    let topicScore = 0;
    for (const topic of CURRICULUM_TOPICS) {
      let s = 0;
      for (const kw of topic.keywords) {
        if (queryLower.includes(kw.toLowerCase())) s += 4;
      }
      if (s > topicScore) {
        topicScore = s;
        matchedTopic = topic;
      }
    }
    if (topicScore >= 4) {
      const firstFormula = matchedTopic.formulas[0];
      return {
        question,
        topicTitle: matchedTopic.title,
        answer: `Great question from **${matchedTopic.title}**! ${matchedTopic.summaryPoints.slice(0, 3).join(" ")}`,
        latex: firstFormula?.latex,
        analogy:
          matchedTopic.loseMarksTips[0]
            ? `Exam Tip: Watch out — ${matchedTopic.loseMarksTips[0]}`
            : undefined,
        source: "local-kb",
      };
    }
  }

  return {
    question,
    topicTitle: bestKb.topicTitle,
    answer: bestKb.answer,
    latex: bestKb.latex,
    analogy: bestKb.analogy,
    source: "local-kb",
  };
}

export async function askProfessorDoubt(
  question: string,
  activeTopicId: string
): Promise<DoubtEntry> {
  const local = resolveLocalDoubt(question, activeTopicId);
  const topic = getTopicById(activeTopicId);

  try {
    const res = await fetch("/api/doubt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question,
        topicTitle: topic.title,
        contextSummary: topic.summaryPoints.join(" "),
      }),
    });

    if (res.ok) {
      const data = (await res.json()) as {
        available?: boolean;
        fallback?: boolean;
        answer?: string;
      };
      if (data.available && !data.fallback && data.answer) {
        return {
          id: `doubt-${Date.now()}`,
          question,
          answer: data.answer,
          latex: local.latex,
          topicTitle: topic.title,
          source: "cloud-ai",
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };
      }
    }
  } catch {
    // Gracefully fall back to local curriculum knowledge base
  }

  return {
    ...local,
    id: `doubt-${Date.now()}`,
    timestamp: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}
