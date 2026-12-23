import type { Question, Status } from "./questions";
import { beeRows, subjects, type Row } from "./catalog";
export { subjects };

export function subjectForQuestion(id: string) {
  return subjects.find((subject) => subject.rows.some((row) => row.id === bankId(id)));
}

// Exam mode retains every printed occurrence. The bank keeps one question and
// one progress record across all of its source references.
const duplicates = new Map<string, string>([
  ["bee-14", "bee-13"],
  ["bee-s15-15", "bee-paper0-4c"],
  ["bee-s21-12", "bee-paper0-6b"],
  ["bee-s22-06", "bee-paper2-4c"],
  ["bee-s23-23", "bee-paper2-5b"],
  ["bee-paper3-1d", "bee-paper0-5c"],
  ["bee-paper0-1f", "bee-51"],
  ["bee-paper1-3b", "bee-51"],
  ["bee-paper2-6a", "bee-52"],
]);

export function bankId(id: string) {
  return duplicates.get(id) ?? id;
}

const groups = new Map<string, Row[]>();
for (const row of beeRows) {
  const id = bankId(row.id);
  const group = groups.get(id) ?? [];
  group.push(row);
  groups.set(id, group);
}

export function subjectQuestions(rows: Row[], user = "guest", source = "all"): Question[] {
  return rows.filter(row => !duplicates.has(row.id)).map((base) => {
    const copies = groups.get(base.id) ?? [base];
    const row = copies.find(item => item.paper === source) ?? base;
    let status: Status = "unsolved";
    let bookmarked = false;
    try {
      for (const item of copies) {
        const saved = localStorage.getItem("qb:" + user + ":" + item.id);
        if (saved === "solved" || (saved === "attempted" && status === "unsolved")) status = saved;
        bookmarked ||= localStorage.getItem("qb:star:" + user + ":" + item.id) === "1";
      }
    } catch {
      /* Browsing still works with storage disabled. */
    }
    const other = copies.filter(item => item !== row);
    const refs = [row, ...other].map(item => [item.paper, item.ref + (item.label ?? ""), item.credit].filter(Boolean).join(" · "));
    const circuit = base.id === "bee-13";
    const theory = base.id === "bee-51" || base.id === "bee-52";
    const title = circuit
      ? base.title.replace("Use superposition", "Use superposition and Thévenin’s theorem")
      : theory && row === base && base.id === "bee-51"
        ? "Derive the transformer EMF equation for sinusoidal flux and explain each factor."
        : row.title;
    return {
      id: base.id, bookmarked, status, title,
      pages: row.pages,
      topics: [...new Set(copies.flatMap(item => item.topics))],
      unit: row.unit, figure: row.figure, papers: copies.map(item => item.paper).filter(Boolean),
      question_number: row.number,
      source_tag: [row.unit === row.kind ? "" : row.unit, ...refs].filter(Boolean).join(" · "),
      kind: row.kind,
      attempt: [...new Set([row, ...other].map(item => item.attempt).filter(Boolean))].join(" / "),
      solution: circuit
        ? { ...base.solution, alternative: other[0].solution }
        : theory ? base.solution : row.solution,
    };
  });
}

export function toggleBookmark(item: Question, user = "guest") {
  try {
    const key = "qb:star:" + user + ":" + item.id;
    if (item.bookmarked) {
      for (const copy of groups.get(item.id) ?? [item]) {
        localStorage.removeItem("qb:star:" + user + ":" + copy.id);
      }
    }
    else localStorage.setItem(key, "1");
    return true;
  } catch {
    return false;
  }
}

export function savePaperStatus(id: string, user: string, status: Status) {
  try {
    localStorage.setItem("qb:" + user + ":" + id, status);
    for (const copy of groups.get(id) ?? []) {
      if (copy.id !== id) localStorage.removeItem("qb:" + user + ":" + copy.id);
    }
    return { error: null };
  } catch {
    return { error: new Error("Unable to save progress in this browser.") };
  }
}
