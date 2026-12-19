import { paperNames } from "./bee";
import { subjects } from "@/lib/papers";

const pairs = [
  ["bee-04", "bee-07"],
  ["bee-09", "bee-14"],
  ["bee-20", "bee-32"],
  ["bee-39", "bee-47"],
  ["bee-53", "bee-59"],
];

// Marks apply only to this practice paper. Send prompts without solutions.
type Part = { id: string; label: string; title: string; marks?: number; pages?: string[] };
export type ExamPaper = {
  path: string;
  name: string;
  selection: boolean;
  groups: { ref: string; instruction: string; parts: Part[] }[];
};
const { rows } = subjects[0];
const practice: ExamPaper = {
  path: "/bee", name: "BEE practice paper", selection: false,
  groups: pairs.map((ids, index) => ({
    ref: "Q" + (index + 1),
    instruction: "Answer both parts.",
    parts: ids.map((id, i) => {
      const row = rows.find(item => item.id === id);
      if (!row) throw new Error("Unknown practice question " + id);
      return { id, label: i === 0 ? "(a)" : "(b)", title: row.title, marks: 5, pages: row.pages };
    }),
  })),
};

export const examPapers: ExamPaper[] = [practice, ...paperNames.map((name, index) => {
  const groups: ExamPaper["groups"] = [];
  for (const { id, ref, title, pages } of rows) {
    if (!ref.startsWith(name + " · ")) continue;
    const [number, label] = ref.slice(name.length + 3).split(" ");
    let group = groups.find(item => item.ref === number);
    if (!group) {
      group = { ref: number, instruction: "", parts: [] };
      groups.push(group);
    }
    group.parts.push({ id, label, title, pages });
  }
  return { name, path: "/paper-" + index, selection: true, groups };
})];
