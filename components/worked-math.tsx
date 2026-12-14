import katex from "katex";
import "katex/dist/katex.min.css";
import type { MathSolution, MathStep } from "@/lib/questions";

function Explanation({ step }: { step: MathStep }) {
  return (
    <>
      <p>{step.text}</p>
      {step.equations.map((formula, i) => (
        <div key={i} className="formula" dangerouslySetInnerHTML={{
          __html: katex.renderToString(formula, { displayMode: true, throwOnError: false, trust: false }),
        }} />
      ))}
    </>
  );
}

export function WorkedMath({ solution }: { solution: MathSolution }) {
  return (
    <>
      <ol className="math-steps">
        {solution.steps.map((step, i) => (
          <li key={i}><Explanation step={step} /></li>
        ))}
      </ol>
      <section className="math-final">
        <h3>Final answer</h3>
        <Explanation step={solution.final} />
      </section>
    </>
  );
}
