export type Status = "unsolved" | "attempted" | "solved";

export type SolutionStep = {
  heading?: string;
  text: string;
  equations: string[];
  diagram?: import("@/components/physics-diagram").DiagramId;
};
export type WorkedSolution = { steps: SolutionStep[]; final: SolutionStep };

export type Question = {
  id: string;
  title: string;
  source_tag: string | null;
  question_number: number | null;
  topics: string[];
  status: Status;
  bookmarked: boolean;
  marks: number;
  attempt?: string;
  solution: WorkedSolution;
};

export function getSourceGroup(sourceTag: string | null): string | null {
  return sourceTag?.split(" · ")[0] || null;
}

const paperOrder = [
  "ESE 2025",
  "KT May 2026",
  "26 Nov 2025 (216U06C102)",
  "7 May 2025 (216U06C102)",
  "KT 2025",
  "ESE 2024",
  "Dec 2024 (50 marks)",
  "Dec 2024 (100 marks)",
  "Feb 2023 (100 marks)",
];

export function getSourceGroupOrder(group: string): number {
  const index = paperOrder.indexOf(group);
  return index === -1 ? 99 : index;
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
