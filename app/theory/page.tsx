import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";

export const metadata = {
  title: "C Programming Theory · PYQs | QB",
  description: "Previous-year C programming theory questions for revision.",
};

const questions = [
  "Explain operations that can be performed on strings (at least 5).",
  "Analyze the use of strlen(), strcpy(), strcmp() and strcat() functions with examples.",
  "Explain the terms variables and constants. How many types of variables are supported by C?",
  "Explain Union in detail with example.",
  "Explain all the storage classes in C with examples.",
  "Differentiate between if-else ladder and nested if-else with suitable examples.",
  "Differentiate between call by value and call by reference with examples.",
  "Explain nested structures with syntax and example.",
  "Explain dynamic memory allocation in C using malloc(), calloc(), realloc() and free().",
  "Explain keywords, identifiers, constants and variables in C with suitable examples and rules for naming identifiers.",
  "Explain recursive functions.",
];

export default function TheoryPage() {
  return (
    <main className="theory-page">
      <header className="theory-topbar">
        <Link className="theory-brand" href="/">
          <span className="theory-brand-mark" aria-hidden="true"><BookOpen size={18} /></span>
          <span>QB<span className="brand-dot">.</span></span>
        </Link>
        <Link className="theory-back" href="/">
          <ArrowLeft size={16} />
          Back to question bank
        </Link>
      </header>

      <div className="theory-content">
        <section className="theory-intro" aria-labelledby="theory-title">
          <p className="theory-eyebrow">C programming · revision</p>
          <h1 id="theory-title">Theory questions</h1>
          <p>Previous-year questions for your C programming revision.</p>
          <div className="theory-meta"><span>11 questions</span><span className="theory-pyq">PYQs</span></div>
        </section>

        <section aria-label="C programming previous-year questions">
          <ol className="theory-list">
            {questions.map((question, index) => (
              <li key={question}>
                <article className="theory-question">
                  <span className="theory-number">{String(index + 1).padStart(2, "0")}</span>
                  <p>{question}</p>
                  <span className="theory-pyq">PYQ</span>
                </article>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
}
