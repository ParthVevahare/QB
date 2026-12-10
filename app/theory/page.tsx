import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";

export const metadata = {
  title: "Theory Questions | QB",
  description: "High-priority C programming theory questions grouped by syllabus module.",
};

const modules = [
  {
    id: "module-1",
    number: "1",
    title: "Introduction to Structured Programming Methodology",
    questions: [
      "What is an algorithm? Explain the characteristics of a good algorithm with an example. Differentiate between an algorithm and a flowchart, and explain the common flowchart symbols.",
      "Explain structured programming and its advantages.",
      "Explain the C program execution process from editing through execution, with a diagram.",
      "Explain C data types with their sizes and ranges. Define variables and constants, and state the rules for naming identifiers.",
      "Explain C operators, operator precedence and associativity, and implicit and explicit type conversion with examples.",
    ],
  },
  {
    id: "module-2",
    number: "2",
    title: "Program Control Functions",
    questions: [
      "Explain two-way selection and multiway selection in C. Compare the switch statement with an if-else ladder.",
      "Differentiate between an if-else ladder and nested if-else with suitable examples.",
      "Explain for, while and do-while loops with syntax and examples. Differentiate between entry-controlled and exit-controlled loops.",
      "Explain break and continue with examples. How do they affect loop control?",
      "Explain the flag concept and counting loops with examples.",
    ],
  },
  {
    id: "module-3",
    number: "3",
    title: "Introduction to Arrays",
    questions: [
      "Explain declaration, initialization, reading and displaying of one-dimensional arrays with an example.",
      "Explain two-dimensional arrays and write a program to read and display a matrix.",
      "Differentiate between a character array and a string in C. Explain string initialization and the role of the null character.",
      "Explain C string input and output functions. Why is scanf(\"%s\") unsuitable for strings containing spaces, and how can this be handled?",
      "Explain at least five string operations and their implementation in C.",
      "Implement strlen, strcpy, strcat and strcmp from scratch without using library functions.",
    ],
  },
  {
    id: "module-4",
    number: "4",
    title: "User Defined Functions and Structures",
    questions: [
      "Explain the need for user-defined functions. Describe function declaration, definition, call and return values with an example.",
      "Explain the categories of functions based on arguments and return values with examples.",
      "Explain call by value and how pointers provide pass-by-reference behavior in C. Illustrate with a swap function.",
      "Explain recursion with an example and differentiate between recursion and iteration.",
      "Explain strlen, strcpy, strcmp and strcat with examples.",
      "Explain structures, including declaration, initialization and member access. Describe an array of structures with an example.",
      "Differentiate between structures and unions with examples. Explain a union and its use.",
      "Explain nested structures with syntax and an example.",
      "Explain pointer declaration, initialization, addition and subtraction with examples.",
      "Explain the relationship between arrays and pointers in C.",
      "Explain how a function can return a pointer, with a suitable example.",
    ],
  },
];

const questionCount = modules.reduce((total, module) => total + module.questions.length, 0);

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
          <p className="theory-eyebrow">C programming · syllabus review</p>
          <h1 id="theory-title">Theory Questions</h1>
          <p>High-priority questions grouped by module. This list focuses on core concepts, comparisons and programming tasks.</p>
          <div className="theory-meta"><span>{questionCount} questions</span></div>
        </section>

        <nav className="theory-module-links" aria-label="Jump to module">
          {modules.map((module) => (
            <a key={module.id} href={`#${module.id}`}>Module {module.number}</a>
          ))}
        </nav>

        {modules.map((module) => (
          <section className="theory-module" id={module.id} key={module.id} aria-labelledby={`${module.id}-title`}>
            <header className="theory-module-heading">
              <p>MODULE {module.number}</p>
              <h2 id={`${module.id}-title`}>{module.title}</h2>
            </header>
            <ol className="theory-list">
              {module.questions.map((question, index) => (
                <li key={question}>
                  <article className="theory-question">
                    <span className="theory-number">{module.number}.{index + 1}</span>
                    <p>{question}</p>
                  </article>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </main>
  );
}
