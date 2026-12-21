import katex from "katex";
import "katex/dist/katex.min.css";
import { ChemistryFigure } from "./chemistry-figure";
import type { WorkedSolution, SolutionStep } from "@/lib/questions";

function Explanation({ step }: { step: SolutionStep }) {
  return (
    <>
      <p>
        {step.heading && <><strong>{step.heading}:</strong>{" "}</>}
        {step.text.split(/\b([A-Za-z])_([A-Za-z])\b/).map((part, index) =>
          index % 3 === 2 ? <sub key={index}>{part}</sub> : part
        )}
      </p>
      {step.figure && <ChemistryFigure id={step.figure} />}
      {step.equations.map((formula, i) => (
        <div key={i} className="formula" dangerouslySetInnerHTML={{
          __html: katex.renderToString(formula, { displayMode: true, throwOnError: false, trust: false }),
        }} />
      ))}
    </>
  );
}

export function SolutionSteps({ solution }: { solution: WorkedSolution }) {
  return (
    <>
      {solution.note && <p className="book-note"><strong>Study note </strong>{solution.note}</p>}
      {!!solution.steps.length && <ol className="math-steps">
        {solution.steps.map((step, i) => (
          <li key={i}><Explanation step={step} /></li>
        ))}
      </ol>}
      {solution.final && <section className="math-final">
        <h3>Final answer</h3>
        <Explanation step={solution.final} />
      </section>}

    </>
  );
}
