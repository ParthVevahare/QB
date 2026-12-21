import { chemistry, paperNames } from "./chemistry";

export type ExamPaper = {
  path: string;
  name: string;
  selection: boolean;
  groups: { ref: string; instruction: string; parts: {
    id: string; label: string; title: string; marks?: number;
  }[] }[];
};

const instructions: Record<string, string>[] = [
  { Q1: "Attempt any two.", Q2: "Choose (i) or (ii). Answer both parts of your choice.",
    Q3: "Choose (i) or (ii). Explain both mechanisms and their uses.",
    Q4: "Answer (a), (b) and either version of (c).", Q5: "Attempt any five." },
  { Q1: "Attempt any two.", Q2: "Choose (i) or both parts of (ii).",
    Q3: "Choose (i) or (ii). Answer both parts of your choice.",
    Q4: "Explain both methods.", Q5: "Answer all three parts." },
  { Q1: "Selected part on oxygen demand.", Q2: "Water treatment and hardness only." },
  { Q4: "Hardness calculation only." },
];

export const examPapers: ExamPaper[] = paperNames.map((name, i) => ({
  name, path: "/paper-" + i, selection: i >= 2,
  groups: Object.entries(instructions[i]).map(([ref, instruction]) => ({
    ref, instruction,
    parts: chemistry.filter(row => row.paper === name && row.ref === ref)
      .map(({ id, label, title, marks }) => ({ id, label, title, marks })),
  })),
}));
