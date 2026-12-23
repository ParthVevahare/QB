import { subjects, examPath, type Subject } from "./catalog";
import { chemistry } from "./chemistry";
import { papers } from "./paper-names";

export type ExamPaper = {
  path: string;
  subject: string;
  title: string;
  name: string;
  scheme: string;
  selection: boolean;
  groups: { ref: string; instruction: string; parts: {
    id: string; label: string; title: string; marks?: number; pages?: string[]; figure?: string; program?: string;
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
  { Q1: "Selected hardness calculation.",
    Q2: "For A, answer (i) and (ii) or the zeolite alternative. For B, choose (i) or (ii).",
    Q5: "Selected short note on energy efficiency." },
];

const chemistryPapers: ExamPaper[] = papers.map(({ name, scheme }, i) => ({
  subject: "/chemistry", title: "Chemistry", name, scheme, path: "/paper-" + i, selection: i >= 2,
  groups: Object.entries(instructions[i]).map(([ref, instruction]) => ({
    ref, instruction,
    parts: chemistry.filter(row => row.paper === name && row.ref === ref)
      .map(({ id, label, title, marks }) => ({ id, label, title, marks })),
  })),
}));

const fullPapers: Record<string, string[]> = {
  "/maths": ["Attempt any two parts.", "Attempt any two parts.", "Attempt both parts of (a) or answer (b).", "Attempt either (a) or (b).", "Answer both parts."],
  "/physics": ["Attempt any two parts.", "Attempt either part.", "Attempt either part.", "Answer this question.", "Answer all five parts."],
};

function buildExam(subject: Subject, name: string, index: number): ExamPaper {
  const groups: ExamPaper["groups"] = [];
  const rules = index === 0 ? fullPapers[subject.path] : undefined;
  const rows = subject.rows.filter(row => row.paper === name);
  if (subject.path === "/spm") rows.sort((a,b) => a.ref.localeCompare(b.ref, "en", {numeric:true}));
  else rows.sort((a,b) => a.number - b.number);
  for (const row of rows) {
    const ref = row.ref.match(/^Q\d+/)?.[0] ?? row.ref;
    let group = groups.find(g => g.ref === ref);
    if (!group) {
      group = { ref, instruction: rules?.[groups.length] ?? "", parts: [] };
      groups.push(group);
    }
    group.parts.push({
      id: row.id, label: row.ref.slice(ref.length).trim(), title: row.title, marks: row.marks,
      pages: row.pages, figure: row.figure, program: row.solution.program,
    });
  }
  return {subject:subject.path, title:subject.name, path:examPath(subject,name),
    name, scheme:subject.title, selection:!rules, groups};
}

const electrical = subjects.find(s => s.path === "/bee")!;
const practice: ExamPaper = {
  path: "/bee", subject: "/bee", title: "BEE", scheme: electrical.title,
  name: "BEE practice paper", selection: false,
  groups: [[4,7],[9,14],[20,32],[39,47],[53,59]].map((pair,i) => ({
    ref:"Q"+(i+1), instruction:"Answer both parts.",
    parts:pair.map((n,j) => {
      const {id,title,pages} = electrical.rows.find(row => row.id === "bee-"+String(n).padStart(2,"0"))!;
      return {id,title,pages,label:j ? "(b)" : "(a)",marks:5};
    }),
  })),
};

export const examPapers = [
  ...chemistryPapers, practice,
  ...subjects.filter(s => s.path !== "/chemistry").flatMap(s => s.papers.map((name,i) => buildExam(s,name,i))),
];
