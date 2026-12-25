import Image from "next/image";
import { useState } from "react";
import { ANSWERS } from "@/lib/answers";
import { getProcedure, getCommonAutocadSetup } from "@/lib/procedures";
import type { WorkedSolution } from "@/lib/questions";

export function ProgramSolution({tag}: {tag: string}) {
  const [message, setMessage] = useState("");
  async function copy() {
    try { await navigator.clipboard.writeText(ANSWERS[tag]); setMessage("Copied"); }
    catch { setMessage("Select the code to copy it manually."); }
  }
  return <>
    <button type="button" className="secondary-btn" onClick={copy}>Copy code</button>
    <span role="status"> {message}</span>
    <pre className="study-code" tabIndex={0}><code>{ANSWERS[tag]}</code></pre>
  </>;
}

export function DrawingSolution({drawing}: {drawing: NonNullable<WorkedSolution["drawing"]>}) {
  const {tag,pdf,answer} = drawing;
  const procedure = getProcedure(tag);
  return <>
    <details className="study-example">
      <summary>AutoCAD setup</summary>
      <pre>{getCommonAutocadSetup()}</pre>
    </details>
    {procedure && <><h3>{procedure.heading}</h3><div className="procedure">{procedure.instructions}</div></>}
    {(/^[MPQR]-Q[45]$/.test(tag) || /^[AC]-Q[45]$/.test(tag)) &&
      <p className="book-note">This drawing was reconstructed from a low-resolution figure. Verify dimensions against the original paper.</p>}
    {tag === "S3-Q2" && <p className="book-note">Use the dimensions in the prompt. The original sheet had different cylinder dimensions.</p>}
    <a className="drawing-preview" href={pdf} target="_blank" rel="noreferrer">
      <Image src={answer} unoptimized width={1100} height={800} alt={"Answer drawing for " + tag} />
      View full-size drawing
    </a>
  </>;
}
