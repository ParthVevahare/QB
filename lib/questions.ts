export type Status = "unsolved" | "attempted" | "solved";

export type Question = {
  id: string;
  title: string;
  source_tag: string | null;
  sheet_number: number | null;
  question_number: number | null;
  course_outcome: string | null;
  question_image_url: string | null;
  answer_image_url: string | null;
  answer_needs_review: boolean;
  topics: string[];
  url: string | null;
  status: Status;
};

export function getReadableSourceTag(sourceTag: string): string {
  const match = sourceTag.match(/^S(\d+)-Q(\d+)$/i);
  return match ? `Sheet ${match[1]} · Question ${match[2]}` : sourceTag;
}

export const STATUS_LABEL: Record<Status, string> = {
  unsolved: "Not started",
  attempted: "In progress",
  solved: "Completed",
};

export function normalizeTopics(topics: string[] | null | undefined): string[] {
  const seen = new Set<string>();
  for (const raw of topics ?? []) {
    for (const part of raw.split(",")) {
      const topic = part.trim();
      if (topic) seen.add(topic);
    }
  }
  return [...seen];
}

const ANSWER_IMAGE_URLS: Record<string, string | null> = {
  "S1-Q1": "/answers/s1-q1.svg",
  "S1-Q2": "/answers/s1-q2.svg",
  "S2-Q1": null,
  "S2-Q2": null,
  "S2-Q3": "/answers/s2-q3.svg",
  "S2-Q4": "/answers/s2-q4.svg",
  "S3-Q1": "/answers/s3-q1.svg",
  "S3-Q2": "/answers/s3-q2.svg",
  "S4-Q1": "/answers/s4-q1.svg",
  "S4-Q2": "/answers/s4-q2.svg",
  "S5-Q1": "/answers/s5-q1.svg",
  "S5-Q2": "/answers/s5-q2.svg",
};
const ANSWERS_NEED_REVIEW = new Set(["S2-Q1", "S2-Q2", "S3-Q2"]);

const QUESTION_IMAGE_URLS: Record<string, string> = {
  "S1-Q1": "/question-figures/s1-q1.svg",
  "S1-Q2": "/question-figures/s1-q2.svg",
  "S5-Q1": "/question-figures/s5-q1.svg",
  "S5-Q2": "/question-figures/s5-q2.svg",
};

export function mapQuestion(row: any): Question {
  const sourceTag = row.source_tag ?? "";
  const answerNeedsReview = ANSWERS_NEED_REVIEW.has(sourceTag);
  const answerImageUrl = Object.prototype.hasOwnProperty.call(ANSWER_IMAGE_URLS, sourceTag)
    ? ANSWER_IMAGE_URLS[sourceTag]
    : row.answer_image_url ?? null;
  return {
    id: row.id,
    title: row.title,
    source_tag: row.source_tag ?? null,
    sheet_number: row.sheet_number == null ? null : Number(row.sheet_number),
    question_number: row.question_number == null ? null : Number(row.question_number),
    course_outcome: row.course_outcome ?? null,
    question_image_url: QUESTION_IMAGE_URLS[sourceTag] ?? row.question_image_url ?? null,
    answer_image_url: answerImageUrl,
    answer_needs_review: answerNeedsReview,
    topics: normalizeTopics(row.topics),
    url: row.url ?? null,
    status: row.user_progress?.[0]?.status ?? "unsolved",
  };
}

/** Short heading for lists. The full statement stays on the detail page. */
export function getShortTitle(statement: string): string {
  const normalized = statement.trim().replace(/\s+/g, " ");
  let title = normalized;
  const boundary = /(?:[.!?]\s+(?=[A-Z])|\s+[—–]\s+|\s+\()/g;
  for (const match of normalized.matchAll(boundary)) {
    const index = match.index ?? -1;
    if (index >= 28) {
      title = normalized.slice(0, index);
      break;
    }
  }
  if (title.length > 80) {
    const cutAt = title.lastIndexOf(" ", 80);
    title = title.slice(0, cutAt > 28 ? cutAt : 80) + "…";
  }
  title = title.trim().replace(/[.,;:!?—–-]+$/, "");
  if (!title) title = normalized || "Untitled question";
  return title[0].toUpperCase() + title.slice(1);
}
