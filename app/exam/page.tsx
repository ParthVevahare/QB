import { Suspense } from "react";
import { examPapers } from "@/lib/exam-papers";
import Exam from "./exam";

export default async function ExamPage({searchParams}: {searchParams: Promise<{subject?: string}>}) {
  const initial = "/" + ((await searchParams).subject ?? "chemistry");
  const subject = examPapers.find(p => p.path === initial || p.subject === initial)?.subject ?? "/chemistry";
  return <Suspense fallback={<main className="loading-screen">Loading papers…</main>}>
    <Exam key={subject} papers={examPapers.filter(p => p.subject === subject)} />
  </Suspense>;
}
