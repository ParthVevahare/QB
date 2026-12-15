import { normalizeTopics, type Question, type Status } from "./questions";

import { maths } from "./maths";
import { physics } from "./physics";

type Pyq = ((typeof maths)[number] | (typeof physics)[number]) & {
  attempt?: string;
};

export const subjects: { path: string; name: string; rows: Pyq[] }[] = [
  { path: "/maths", name: "Applied Maths - I", rows: maths },
  { path: "/physics", name: "Engineering Physics", rows: physics },
];

export function subjectForQuestion(id: string) {
  return subjects.find((subject) => subject.rows.some((row) => row.id === id));
}

export function subjectQuestions(rows: Pyq[], user = "guest"): Question[] {
  return rows.map((row) => {
    let saved = null,
      bookmarked = false;
    try {
      saved = localStorage.getItem("qb:" + user + ":" + row.id);
      bookmarked =
        localStorage.getItem("qb:star:" + user + ":" + row.id) === "1";
    } catch {
      /* Browsing still works with storage disabled. */
    }
    return {
      id: row.id,
      bookmarked,
      title: row.title,
      topics: normalizeTopics([row.topic]),
      question_number: row.number,
      source_tag: row.paper + " · " + row.ref,
      status: saved === "solved" || saved === "attempted" ? saved : "unsolved",
      marks: row.marks,
      attempt: row.attempt,
      solution: row.solution,
    };
  });
}

export function toggleBookmark(item: Question, user = "guest") {
  try {
    const key = "qb:star:" + user + ":" + item.id;
    if (item.bookmarked) localStorage.removeItem(key);
    else localStorage.setItem(key, "1");
    return true;
  } catch {
    return false;
  }
}

export function savePaperStatus(id: string, user: string, status: Status) {
  try {
    localStorage.setItem("qb:" + user + ":" + id, status);
    return { error: null };
  } catch {
    return { error: new Error("Unable to save progress in this browser.") };
  }
}
