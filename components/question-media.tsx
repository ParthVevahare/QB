import Image from "next/image";
import { BookPages } from "./book-pages";
import { EXAMPLES } from "@/lib/examples";

export function QuestionMedia({item}: {item: {title: string; pages?: string[]; figure?: string; program?: string; solution?: {program?: string}}}) {
  const tag = item.program ?? item.solution?.program;
  return <>
    <BookPages pages={item.pages} label={item.title} />
    {item.figure && <a href={item.figure} target="_blank" rel="noreferrer" className="drawing-preview">
      <Image unoptimized src={item.figure} width={850} height={600} alt="Open reference drawing at full size" />
    </a>}
    {tag && EXAMPLES[tag]?.map((sample,i) =>
      <details className="study-example" key={i}>
        <summary>Example {i+1}</summary>
        {sample.input && <><strong>Input</strong><pre>{sample.input}</pre></>}
        <strong>Output</strong><pre>{sample.output}</pre>
      </details>)}
  </>;
}
