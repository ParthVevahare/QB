import { chemistry } from "./chemistry";
import { physics, type PhysicsQuestion } from "./physics";
import archive from "./physics-archive.json";
import { maths } from "./maths";
import { bee, paperNames as electricalPapers } from "./bee";
import drawing from "./drawing.json";
import programs from "./spm.json";
import theory from "./theory.json";
import type { WorkedSolution } from "./questions";
import theoryAnswers from "./theory-answers.json";
import answerTopics from "./answer-topics.json";

const topicsById: Record<string, string[]> = answerTopics;
const theoryById: Record<string, string> = theoryAnswers;

export type Row = {
  id: string; title: string; unit: string; paper: string; number: number;
  topics: string[]; kind: string; ref: string; label?: string; marks?: number;
  credit?: string; attempt?: string; pages?: string[]; figure?: string;
  solution: WorkedSolution;
};
export type Subject = {
  path: string; name: string; title: string; rows: Row[];
  facet: string; source: string; papers: string[];
};

export const physicsNames: Record<string,string> = {
  "KT May 2026": "KT 2026",
  "ESE 2025": "ESE 2025 A",
  "26 Nov 2025 (216U06C102)": "ESE 2025 B",
  "7 May 2025 (216U06C102)": "ESE 2025 C",
  "ESE 2024": "ESE 2024 A",
  "Dec 2024 (50 marks)": "ESE 2024 B",
  "Dec 2024 (100 marks)": "ESE 2024 C",
  "Feb 2023 (100 marks)": "ESE 2023",
};

function marked(item: (typeof maths)[number] | PhysicsQuestion, earlier = false): Row {
  const paper = item.id.startsWith("ep-") ? physicsNames[item.paper] : item.paper;
  return {
    ...item, paper, unit: earlier ? "Earlier syllabus" : item.topic,
    topics: [item.topic], kind: item.marks + " marks",
    attempt: [paper !== item.paper ? item.paper : "", "attempt" in item ? item.attempt : ""].filter(Boolean).join(" · "),
  };
}
const physicsRows = [
  ...physics.map(item => marked(item)),
  ...(archive as PhysicsQuestion[]).map(item => marked(item, true)),
].sort((a,b) => Object.values(physicsNames).indexOf(a.paper) - Object.values(physicsNames).indexOf(b.paper) || a.number - b.number);

export const beeRows: Row[] = bee.map(item => {
  const paper = electricalPapers.find(name => item.ref.startsWith(name + " · ")) ?? "";
  return { ...item, unit: item.paper, paper,
    ref: paper ? item.ref.slice(paper.length + 3) : item.ref,
    topics: [item.topic] };
});

const drawingRows: Row[] = drawing.map((item, i) => {
  const [group, ...part] = item.tag.split("-");
  const sheet = group.startsWith("S");
  const paper = sheet ? "" : "ESE 2025 " + group;
  return {
    id: "ed-" + item.tag.toLowerCase(), title: item.title,
    unit: sheet ? "Sheet " + group.slice(1) : item.co, paper,
    topics: item.topics.filter(t => !t.startsWith("Exam Set ")), kind: item.co,
    ref: part.join(" "), number: i + 1, figure: item.figure ?? undefined,
    solution: { steps: [], drawing: item },
  };
});

function programmingTopic(topic: string) {
  if (topic.startsWith("Unions,")) return "Structures and Unions";
  if (topic.startsWith("Arrays")) return "Arrays";
  if (topic.startsWith("Character")) return "Character arrays and strings";
  if (topic.startsWith("Introduction to Pointers")) return "Pointers";
  if (topic.startsWith("Looping")) return "Loops and flags";
  if (topic.startsWith("Decision")) return "Decisions and branching";
  return topic;
}
const spmRows: Row[] = programs.map((item, i) => {
  const exam = item.tag.match(/^ESE-([A-Z])(?:-2025-| )(.+)$/);
  return {
    id: "spm-" + item.tag.replaceAll(" ", "-").toLowerCase(), title: item.title,
    unit: "Module " + item.unit, paper: exam ? "ESE " + (item.tag.includes("-2025-") ? "2025 " : "Set ") + exam[1] : "",
    ref: exam ? exam[2] : item.tag, credit: item.marks ? item.marks + " marks" : "",
    topics: [programmingTopic(item.topic)], kind: /^M\dE-/.test(item.tag) ? "Easy" : "Developed",
    number: i + 1, solution: {steps: [], program: item.tag},
  };
});
for (const mod of theory) {
  mod.questions.forEach((title, index) => spmRows.push({
    id: "spm-theory-" + mod.number + "-" + (index+1), title, unit: "Module " + mod.number,
    paper: "", ref: "Q" + (index+1), topics: [mod.title], kind: "Theory",
    number: spmRows.length + 1, solution: { steps: [], theory: theoryById["spm-theory-" + mod.number + "-" + (index+1)] },
  }));
}

function subject(path: string, name: string, title: string, rows: Row[], facet: string, source: string,
  papers = [...new Set(rows.map(row => row.paper).filter(Boolean))]): Subject {
  if (path !== "/bee") {
    rows = rows.map(row => ({
      ...row,
      topics: [...new Set([...row.topics, ...(topicsById[row.id] ?? [])])],
      solution: {
        ...row.solution,
        pdf: row.solution.drawing?.pdf ?? `/answer-pdfs/${row.id}.pdf`,
      },
    }));
  }
  return { path, name, title, rows, facet, source, papers };
}
export const subjects = [
  subject("/chemistry", "Chemistry", "Engineering Chemistry", chemistry, "Type", "Unit"),
  subject("/maths", "Maths I", "Applied Maths I", maths.map(item => marked(item)), "Marks", "Topic"),
  subject("/physics", "Physics", "Engineering Physics", physicsRows, "Marks", "Unit", Object.values(physicsNames)),
  subject("/bee", "BEE", "Basic Electrical Engineering", beeRows, "Type", "Unit", electricalPapers),
  subject("/drawing", "Drawing", "Engineering Drawing", drawingRows, "Course outcome", "Sheet"),
  subject("/spm", "SPM", "Structured Programming Methodology", spmRows, "Level", "Module"),
];

export function examPath(subject: Subject, paper: string) {
  const i = subject.papers.indexOf(paper);
  if (i < 0) return subject.path;
  return subject.path === "/chemistry" ? "/paper-" + i : subject.path + "-" + i;
}
