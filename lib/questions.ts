export type Status = "unsolved" | "attempted" | "solved";

export type Question = {
  id: string;
  title: string; // full question statement as stored in DB
  source_tag: string | null;
  module: number | null;
  year: number | null;
  ese_marks: string | null;
  topics: string[];
  url: string | null;
  status: Status;
};

/** Convert compact module source IDs into readable labels for display. */
export function getReadableSourceTag(sourceTag: string): string {
  const match = sourceTag.match(/^M(\d+)(E|D)-(\d+)$/i);
  if (!match) return sourceTag;

  const [, moduleNumber, levelCode, questionNumber] = match;
  const level = levelCode.toUpperCase() === "E" ? "Easy" : "Developed";
  return `Module ${moduleNumber} – ${level} – Question ${questionNumber}`;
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
      const t = part.trim();
      if (t) seen.add(t);
    }
  }
  return [...seen];
}

export function mapQuestion(row: any): Question {
  return {
    id: row.id,
    title: row.title,
    source_tag: row.source_tag ?? null,
    module: row.module == null ? null : Number(row.module),
    year: row.year == null ? null : Number(row.year),
    ese_marks: row.ese_marks == null ? null : String(row.ese_marks),
    topics: normalizeTopics(row.topics),
    url: row.url ?? null,
    status: row.user_progress?.[0]?.status ?? "unsolved",
  };
}

/** Returns a question's section/module number, using its source tag if metadata is missing. */
export function getQuestionSection(question: Pick<Question, "module" | "source_tag">): number | null {
  if (question.module != null && Number.isFinite(question.module)) return question.module;
  const match = question.source_tag?.match(/^M(\d+)(?:[A-Z]+-\d+)?$/i);
  return match ? Number(match[1]) : null;
}

/** Short heading for lists. The full statement stays on the detail page. */
export function getShortTitle(statement: string): string {
  const normalized = statement.trim().replace(/\s+/g, " ");
  const task = normalized.replace(
    /^(?:write|create|develop|implement)\s+(?:(?:a|an)\s+)?(?:(?:c\+\+|c#|c|java|python)\s+)?(?:program|algorithm)\s+(?:to|that|which|for)\s+/i,
    "",
  );

  const boundary = /(?:[.!?]\s+(?=[A-Z])|\s+[—–]\s+|\s+\()/g;
  let title = task;
  for (const match of task.matchAll(boundary)) {
    const index = match.index ?? -1;
    if (index >= 28) {
      title = task.slice(0, index);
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
