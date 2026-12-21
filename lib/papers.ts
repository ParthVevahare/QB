import type { Question, Status } from "./questions";
import { chemistry, type Entry } from "./chemistry";

export const subjects = [{ path: "/chemistry", name: "Chemistry", rows: chemistry }];

export function subjectForQuestion(id: string) {
  return subjects.find(subject => subject.rows.some(row => row.id === id));
}

export function subjectQuestions(rows: Entry[], user = "guest"): Question[] {
  return rows.map(row => {
    let status: Status = "unsolved";
    let bookmarked = false;
    try {
      const saved = localStorage.getItem("qb:" + user + ":" + row.id);
      if (saved === "solved" || saved === "attempted") status = saved;
      bookmarked = localStorage.getItem("qb:star:" + user + ":" + row.id) === "1";
    } catch { /* Private browsing can disable storage. */ }
    return {
      id: row.id, bookmarked, status, title: row.title,
      topics: row.topics, question_number: row.number,
      source_tag: [row.unit, row.paper, row.ref + row.label, row.credit].filter(Boolean).join(" · "),
      kind: row.kind, solution: row.solution,
    };
  });
}

export function toggleBookmark(item: Question, user = "guest") {
  try {
    const key = "qb:star:" + user + ":" + item.id;
    if (item.bookmarked) localStorage.removeItem(key);
    else localStorage.setItem(key, "1");
    return true;
  } catch { return false; }
}

export function savePaperStatus(id: string, user: string, status: Status) {
  try {
    localStorage.setItem("qb:" + user + ":" + id, status);
    return { error: null };
  } catch { return { error: new Error("Unable to save progress in this browser.") }; }
}
