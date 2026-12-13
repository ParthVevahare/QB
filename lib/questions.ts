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
  marks?: number;
  attempt?: string;
  solution?: string;
};

export function getSourceGroup(sourceTag: string | null): string | null {
  if (!sourceTag) return null;
  if (sourceTag.startsWith("ESE 2025 ·")) return "ESE 2025";
  if (sourceTag.startsWith("KT 2025 ·")) return "KT 2025";
  const sheet = sourceTag.match(/^S(\d+)-Q/i);
  if (sheet) return `sheet-${sheet[1]}`;
  const exam = sourceTag.match(/^([ACMPQR])-Q/i);
  return exam ? `exam-${exam[1].toUpperCase()}` : null;
}

export function getSourceGroupLabel(group: string): string {
  if (group.startsWith("sheet-")) return `Assignment Sheet ${group.slice(6)}`;
  if (group.startsWith("exam-")) return `ESE 2025 Set ${group.slice(5)}`;
  return group;
}

export function getSourceGroupOrder(group: string): number {
  if (group.startsWith("sheet-")) return Number(group.slice(6));
  if (group.startsWith("exam-")) return 10 + "ACMPQR".indexOf(group.slice(5));
  if (group === "ESE 2025") return 20;
  if (group === "KT 2025") return 21;
  return 99;
}

export function compareQuestionOrder(
  a: Pick<Question, "source_tag" | "question_number">,
  b: Pick<Question, "source_tag" | "question_number">,
): number {
  const groupA = getSourceGroup(a.source_tag) ?? "unknown";
  const groupB = getSourceGroup(b.source_tag) ?? "unknown";
  return getSourceGroupOrder(groupA) - getSourceGroupOrder(groupB) ||
    (a.question_number ?? Number.MAX_SAFE_INTEGER) - (b.question_number ?? Number.MAX_SAFE_INTEGER) ||
    (a.source_tag ?? "").localeCompare(b.source_tag ?? "");
}

const ANSWER_PDF_URLS: Record<string, string> = {
  "R-Q5": "/answer-pdfs/exam-r-q5.pdf",
  "R-Q4": "/answer-pdfs/exam-r-q4.pdf",
  "Q-Q5": "/answer-pdfs/exam-q-q5.pdf",
  "Q-Q4": "/answer-pdfs/exam-q-q4.pdf",
  "P-Q5": "/answer-pdfs/exam-p-q5.pdf",
  "P-Q4": "/answer-pdfs/exam-p-q4.pdf",
  "M-Q5": "/answer-pdfs/exam-m-q5.pdf",
  "M-Q4": "/answer-pdfs/exam-m-q4.pdf",
  "C-Q4": "/answer-pdfs/exam-c-q4.pdf",
  "A-Q4": "/answer-pdfs/exam-a-q4.pdf",
  "C-Q5": "/answer-pdfs/exam-c-q5.pdf",
  "A-Q5": "/answer-pdfs/exam-a-q5.pdf",
  "S3-Q2": "/answer-pdfs/s3-q2.pdf",
  "S2-Q2": "/answer-pdfs/s2-q2.pdf",
  "S2-Q1": "/answer-pdfs/s2-q1.pdf",
  "A-Q1-A": "/answer-pdfs/exam-a-q1-a.pdf",
  "A-Q1-B": "/answer-pdfs/exam-a-q1-b.pdf",
  "A-Q2-A": "/answer-pdfs/exam-a-q2-a.pdf",
  "A-Q2-B": "/answer-pdfs/exam-a-q2-b.pdf",
  "A-Q3-A": "/answer-pdfs/exam-a-q3-a.pdf",
  "A-Q3-B": "/answer-pdfs/exam-a-q3-b.pdf",
  "C-Q1-A": "/answer-pdfs/exam-c-q1-a.pdf",
  "C-Q1-B": "/answer-pdfs/exam-c-q1-b.pdf",
  "C-Q2-A": "/answer-pdfs/exam-c-q2-a.pdf",
  "C-Q2-B": "/answer-pdfs/exam-c-q2-b.pdf",
  "C-Q3-A": "/answer-pdfs/exam-c-q3-a.pdf",
  "C-Q3-B": "/answer-pdfs/exam-c-q3-b.pdf",
  "S1-Q1": "/answer-pdfs/s1-q1.pdf",
  "S1-Q2": "/answer-pdfs/s1-q2.pdf",
  "S2-Q3": "/answer-pdfs/s2-q3.pdf",
  "S2-Q4": "/answer-pdfs/s2-q4.pdf",
  "S3-Q1": "/answer-pdfs/s3-q1.pdf",
  "S4-Q1": "/answer-pdfs/s4-q1.pdf",
  "S4-Q2": "/answer-pdfs/s4-q2.pdf",
  "S5-Q1": "/answer-pdfs/s5.pdf",
  "S5-Q2": "/answer-pdfs/s5.pdf",
  "M-Q1-A": "/answer-pdfs/exam-m-q1-a.pdf",
  "M-Q1-B": "/answer-pdfs/exam-m-q1-b.pdf",
  "M-Q2-A": "/answer-pdfs/exam-m-q2-a.pdf",
  "M-Q2-B": "/answer-pdfs/exam-m-q2-b.pdf",
  "M-Q3-A": "/answer-pdfs/exam-m-q3-a.pdf",
  "M-Q3-B": "/answer-pdfs/exam-m-q3-b.pdf",
  "P-Q1-A": "/answer-pdfs/exam-p-q1-a.pdf",
  "P-Q1-B": "/answer-pdfs/exam-p-q1-b.pdf",
  "P-Q2-A": "/answer-pdfs/exam-p-q2-a.pdf",
  "P-Q2-B": "/answer-pdfs/exam-p-q2-b.pdf",
  "P-Q3-A": "/answer-pdfs/exam-p-q3-a.pdf",
  "P-Q3-B": "/answer-pdfs/exam-p-q3-b.pdf",
  "Q-Q1-A": "/answer-pdfs/exam-q-q1-a.pdf",
  "Q-Q1-B": "/answer-pdfs/exam-q-q1-b.pdf",
  "Q-Q2-A": "/answer-pdfs/exam-q-q2-a.pdf",
  "Q-Q2-B": "/answer-pdfs/exam-q-q2-b.pdf",
  "Q-Q3-A": "/answer-pdfs/exam-q-q3-a.pdf",
  "Q-Q3-B": "/answer-pdfs/exam-q-q3-b.pdf",
  "R-Q1-A": "/answer-pdfs/exam-r-q1-a.pdf",
  "R-Q1-B": "/answer-pdfs/exam-r-q1-b.pdf",
  "R-Q2-A": "/answer-pdfs/exam-r-q2-a.pdf",
  "R-Q2-B": "/answer-pdfs/exam-r-q2-b.pdf",
  "R-Q3-A": "/answer-pdfs/exam-r-q3-a.pdf",
  "R-Q3-B": "/answer-pdfs/exam-r-q3-b.pdf",
};

export function getAnswerPdfUrl(sourceTag: string | null): string | null {
  return sourceTag ? ANSWER_PDF_URLS[sourceTag] ?? null : null;
}

export function getReadableSourceTag(sourceTag: string): string {
  const sheet = sourceTag.match(/^S(\d+)-Q(\d+)$/i);
  if (sheet) return `Sheet ${sheet[1]} · Question ${sheet[2]}`;
  const exam = sourceTag.match(/^([ACMPQR])-Q(\d+)(?:-([A-Z]))?$/i);
  if (exam) return `ESE 2025 Set ${exam[1].toUpperCase()} · Q${exam[2]}${exam[3] ? ` (${exam[3].toLowerCase()})` : ""}`;
  return sourceTag;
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
  "R-Q5": "/answers/exam-r-q5.png",
  "R-Q4": "/answers/exam-r-q4.png",
  "Q-Q5": "/answers/exam-q-q5.png",
  "Q-Q4": "/answers/exam-q-q4.png",
  "P-Q5": "/answers/exam-p-q5.png",
  "P-Q4": "/answers/exam-p-q4.png",
  "M-Q5": "/answers/exam-m-q5.png",
  "M-Q4": "/answers/exam-m-q4.png",
  "C-Q4": "/answers/exam-c-q4.png",
  "A-Q4": "/answers/exam-a-q4.png",
  "C-Q5": "/answers/exam-c-q5.png",
  "A-Q5": "/answers/exam-a-q5.png",
  "S3-Q2": "/answers/s3-q2.png",
  "S2-Q2": "/answers/s2-q2.png",
  "S2-Q1": "/answers/s2-q1.png",
  "S1-Q1": "/answers/s1-q1.svg",
  "S1-Q2": "/answers/s1-q2.svg",
  "S2-Q3": "/answers/s2-q3.svg",
  "S2-Q4": "/answers/s2-q4.svg",
  "S3-Q1": "/answers/s3-q1.svg",
  "S4-Q1": "/answers/s4-q1.svg",
  "S4-Q2": "/answers/s4-q2.svg",
  "S5-Q1": "/answers/s5-q1.svg",
  "S5-Q2": "/answers/s5-q2.svg",
};
const ANSWERS_NEED_REVIEW = new Set<string>();

const QUESTION_IMAGE_URLS: Record<string, string> = {
  "S1-Q1": "/question-figures/s1-q1.svg",
  "S1-Q2": "/question-figures/s1-q2.svg",
  "S5-Q1": "/question-figures/s5-q1.svg",
  "S5-Q2": "/question-figures/s5-q2.svg",
};

export function mapQuestion(row: any): Question {
  const sourceTag = row.source_tag ?? "";
  const answerNeedsReview = ANSWERS_NEED_REVIEW.has(sourceTag);
  const examAnswer = sourceTag.match(/^([ACMPQR])-Q([1-3])-([AB])$/);
  const examAnswerImageUrl = examAnswer
    ? `/answers/exam-${examAnswer[1].toLowerCase()}-q${examAnswer[2]}-${examAnswer[3].toLowerCase()}.png`
    : null;
  const answerImageUrl = Object.prototype.hasOwnProperty.call(ANSWER_IMAGE_URLS, sourceTag)
    ? ANSWER_IMAGE_URLS[sourceTag]
    : examAnswerImageUrl ?? row.answer_image_url ?? null;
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
