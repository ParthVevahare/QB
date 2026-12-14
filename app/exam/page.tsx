import { Suspense } from "react";
import { examPapers } from "@/lib/exam-papers";
import Exam from "./exam";

export default function ExamPage() {
  return <Suspense fallback={<main className="loading-screen">Loading papers…</main>}>
    <Exam papers={examPapers} />
  </Suspense>;
}
