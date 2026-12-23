import { QuestionMedia } from "@/components/question-media";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SolutionSteps } from "@/components/solution-steps";
import { subjects } from "@/lib/papers";
import type { ExamPaper } from "@/lib/exam-papers";

type Props = { paper: ExamPaper; answers: Record<string, string> };

export default function Comparison({ paper, answers }: Props) {
  const parts = paper.groups.flatMap(group => group.parts.map(part => ({
    ...part, ref: group.ref + part.label,
  })));
  const [index, setIndex] = useState(() => Math.max(0, parts.findIndex(part => answers[part.ref]?.trim())));
  const part = parts[index];
  const answer = answers[part.ref];
  const solution = subjects.find(s => s.path === paper.subject)?.rows
    .find(row => row.id === part.id)?.solution;

  return <>
    <div className="review-controls">
      <button className="secondary-btn" aria-label="Previous part" disabled={!index}
        onClick={() => setIndex(index - 1)}><ChevronLeft size={18} /></button>
      <select aria-label="Review question" value={index} onChange={e => setIndex(Number(e.target.value))}>
        {parts.map(({ ref }, i) => <option key={ref} value={i}>
          {ref} · {answers[ref]?.trim() ? "Answered" : "Unanswered"}
        </option>)}
      </select>
      <button className="secondary-btn" aria-label="Next part" disabled={index === parts.length - 1}
        onClick={() => setIndex(index + 1)}><ChevronRight size={18} /></button>
    </div>
    <div className="review-question" aria-live="polite">
      <strong>{part.ref}{part.marks && " · " + part.marks + " marks"}</strong>
      <p>{part.title}</p>
      <QuestionMedia item={part} />
    </div>
    <div className="review-columns" key={part.ref}>
      <section className="review-response">
        <h3>Your answer</h3>
        <p>{answer?.trim() ? answer : "No answer entered."}</p>
      </section>
      <section className="worked-solution">
        <h3>Worked solution</h3>
        {!solution ? <p>No solution available for this part.</p>
          : <SolutionSteps solution={solution} />}
      </section>
    </div>
  </>;
}
