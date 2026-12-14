import { subjects } from "@/lib/papers";

const rules = {
  "/maths": [
    "Attempt any two parts.",
    "Attempt any two parts.",
    "Attempt both parts of (a) or answer (b).",
    "Attempt either (a) or (b).",
    "Answer both parts.",
  ],
  "/physics": [
    "Attempt any two parts.",
    "Attempt either part.",
    "Attempt either part.",
    "Answer this question.",
    "Answer all five parts.",
  ],
};

// Build the exam payload on the server. Only prompts and marks cross into the exam client.
export const examPapers = subjects.map(({ path, name, rows }) => ({
  path,
  name,
  groups: rules[path as keyof typeof rules].map((instruction, index) => {
    const ref = "Q" + (index + 1);
    return {
      ref, instruction,
      parts: rows.filter(row => row.paper === "ESE 2025" && row.ref.startsWith(ref))
        .map(({ ref: label, title, marks }) => ({ label: label.slice(ref.length), title, marks })),
    };
  }),
}));

export type ExamPaper = typeof examPapers[number];
