import { subjects } from "@/lib/papers";

const pairs = [
  ["bee-04", "bee-07"],
  ["bee-09", "bee-14"],
  ["bee-20", "bee-32"],
  ["bee-39", "bee-47"],
  ["bee-53", "bee-59"],
];

// Marks apply only to this practice paper. Send prompts without solutions.
export const examPapers = subjects.map(({ path, name, rows }) => ({
  path, name,
  groups: pairs.map((ids, index) => ({
    ref: "Q" + (index + 1),
    instruction: "Answer both parts.",
    parts: ids.map((id, i) => {
      const row = rows.find(item => item.id === id);
      if (!row) throw new Error("Unknown practice question " + id);
      return { id, label: i === 0 ? "(a)" : "(b)", title: row.title, marks: 5 };
    }),
  })),
}));

export type ExamPaper = typeof examPapers[number];
