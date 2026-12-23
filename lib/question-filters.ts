import { physicsNames } from "./catalog";
import { resolvePaperName } from "./paper-names";
import {
  compareQuestionOrder,
  type Question,
  type Status,
} from "./questions";

export const ALL_TOPICS = "All topics";
export const ALL_STATUS = "all";
export const ALL_SOURCES = "all";
export const ALL_OUTCOMES = "all";

export type Filters = {
  saved: boolean;
  query: string;
  topicFilter: string;
  sourceFilter: string;
  outcomeFilter: string;
  statusFilter: Status | typeof ALL_STATUS;
  sortOrder: "recent" | "sheet";
};

export function readFilters(params: Pick<URLSearchParams, "get">, subject = ""): Filters {
  const source = params.get("source") || ALL_SOURCES;
  const outcome = params.get("outcome") || ALL_OUTCOMES;
  const status = params.get("progress");
  return {
    saved: params.get("saved") === "1",
    query: params.get("q") ?? "",
    topicFilter: params.get("topic") || ALL_TOPICS,
    sourceFilter: subject === "/physics" ? physicsNames[source] ?? source : resolvePaperName(source),
    outcomeFilter: /^\d+$/.test(outcome) ? outcome + " marks" : outcome,
    statusFilter:
      status === "solved" || status === "unsolved" || status === "attempted"
        ? status
        : ALL_STATUS,
    sortOrder: params.get("sort") === "recent" ? "recent" : "sheet",
  };
}

export function filterSuffix(filters: Filters) {
  const params = new URLSearchParams();
  if (filters.saved) params.set("saved", "1");
  if (filters.query) params.set("q", filters.query);
  if (filters.topicFilter !== ALL_TOPICS)
    params.set("topic", filters.topicFilter);
  if (filters.sourceFilter !== ALL_SOURCES)
    params.set("source", filters.sourceFilter);
  if (filters.outcomeFilter !== ALL_OUTCOMES)
    params.set("outcome", filters.outcomeFilter);
  if (filters.statusFilter !== ALL_STATUS)
    params.set("progress", filters.statusFilter);
  if (filters.sortOrder === "recent") params.set("sort", "recent");
  return params.size ? "?" + params.toString() : "";
}

export function matchesSource(q: Question, source: string) {
  return source === ALL_SOURCES || source === q.unit || q.papers.includes(source) ||
    (source === "ese-only" && q.papers.some(p => p.startsWith("ESE ")));
}

export function filterQuestions(questions: Question[], filters: Filters) {
  const {
    query,
    topicFilter,
    statusFilter,
    sourceFilter,
    outcomeFilter,
    sortOrder,
  } = filters;
  const words = query
    .normalize("NFKC")
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  const matches = questions.filter((q) => {
    const searchable = `${q.title} ${q.source_tag ?? ""} ${q.topics.join(" ")}`
      .normalize("NFKC")
      .toLowerCase();
    return (
      (!filters.saved || q.bookmarked) &&
      words.every((word) => searchable.includes(word)) &&
      (topicFilter === ALL_TOPICS || q.topics.includes(topicFilter)) &&
      (statusFilter === ALL_STATUS || q.status === statusFilter) &&
      matchesSource(q, sourceFilter) &&
      (outcomeFilter === ALL_OUTCOMES || q.kind === outcomeFilter)
    );
  });
  if (matches[0]?.papers.includes(sourceFilter)) return matches.sort((a, b) => (a.question_number ?? 0) - (b.question_number ?? 0));
  if (sortOrder === "sheet") {
    if (/^(ep-|am1-|ed-)/.test(matches[0]?.id ?? "")) return matches;
    return matches.sort(compareQuestionOrder);
  }
  if (matches[0]?.id.startsWith("bee-")) return matches;
  const year = (q: Question) => Number(q.papers[0]?.match(/20\d\d/)?.[0] ?? 0);
  return matches.sort((a,b) => year(b) - year(a));
}
