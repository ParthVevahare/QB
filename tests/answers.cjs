const fs = require("node:fs");
const assert = require("node:assert/strict");
const ts = require("typescript");

require.extensions[".ts"] = (mod, file) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  });
  mod._compile(outputText, file);
};

const { subjects, subjectQuestions } = require("../lib/papers.ts");
const { filterQuestions, readFilters } = require("../lib/question-filters.ts");
const { ANSWERS } = require("../lib/answers.ts");
const extra = require("../lib/answer-topics.json");
const urls = new Set();
const ids = new Set();
let theory = 0, programs = 0, drawings = 0;

for (const subject of subjects) {
  const questions = subjectQuestions(subject.rows);
  if (subject.path === "/bee") {
    assert(questions.every(q => !q.solution.pdf && !extra[q.id]));
    continue;
  }
  const tags = new Set();
  for (const { id, topics, solution } of questions) {
    assert(!ids.has(id), id);
    ids.add(id);
    assert(topics.length && topics.every(t => t && t === t.trim()), id);
    assert.equal(topics.length, new Set(topics.map(t => t.toLowerCase())).size, id);
    for (const tag of topics) tags.add(tag);
    const url = solution.pdf;
    assert.match(url, /^\/answer-pdfs\/[a-z0-9.-]+\.pdf$/);
    assert(!urls.has(url), url);
    urls.add(url);
    const pdf = fs.readFileSync("public" + url);
    assert.equal(pdf.subarray(0, 5).toString(), "%PDF-", id);
    assert(pdf.subarray(-64).includes("%%EOF"), id);
    if (solution.drawing) {
      drawings++;
      assert.equal(solution.drawing.pdf, url);
      assert(fs.existsSync("public" + solution.drawing.answer), id);
    } else assert.equal(url, "/answer-pdfs/" + id + ".pdf");
    if (id.startsWith("spm-theory-")) {
      theory++;
      assert(solution.theory?.length > 100, id);
    } else if (id.startsWith("spm-")) {
      programs++;
      assert(ANSWERS[solution.program]?.includes("main("), id);
    }
  }
  for (const topic of tags) {
    const filter = readFilters(new URLSearchParams({ topic }), subject.path);
    const found = filterQuestions(questions, filter).map(q => q.id).sort();
    assert.deepEqual(found, questions.filter(q => q.topics.includes(topic)).map(q => q.id).sort(), topic);
  }
  console.log(subject.name, questions.length, "answers,", tags.size, "topics");
}
assert.deepEqual([urls.size, drawings, theory, programs], [364, 60, 27, 123]);
for (const key of Object.keys(extra)) assert(ids.has(key), key);
