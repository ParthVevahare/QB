import { compareQuestionOrder, getSourceGroup, type Question, type Status } from "./questions";

export const ALL_TOPICS = "All topics";
export const ALL_STATUS = "all";
export const ALL_SOURCES = "all";
export const ESE_ONLY = "ese-only";
export const ALL_OUTCOMES = "all";

export type Filters = {
  query: string;
  topicFilter: string;
  sourceFilter: string;
  outcomeFilter: string;
  statusFilter: Status | typeof ALL_STATUS;
  sortOrder: "recent" | "sheet";
};

export function readFilters(params: Pick<URLSearchParams, "get">): Filters {
  const status = params.get("progress");
  return {
    query: params.get("q") ?? "",
    topicFilter: params.get("topic") || ALL_TOPICS,
    sourceFilter: params.get("source") || ALL_SOURCES,
    outcomeFilter: params.get("outcome") || ALL_OUTCOMES,
    statusFilter: status === "solved" || status === "unsolved" || status === "attempted" ? status : ALL_STATUS,
    sortOrder: params.get("sort") === "recent" ? "recent" : "sheet",
  };
}

export function filterSuffix(filters: Filters) {
  const params = new URLSearchParams();
  if (filters.query) params.set("q", filters.query);
  if (filters.topicFilter !== ALL_TOPICS) params.set("topic", filters.topicFilter);
  if (filters.sourceFilter !== ALL_SOURCES) params.set("source", filters.sourceFilter);
  if (filters.outcomeFilter !== ALL_OUTCOMES) params.set("outcome", filters.outcomeFilter);
  if (filters.statusFilter !== ALL_STATUS) params.set("progress", filters.statusFilter);
  if (filters.sortOrder === "recent") params.set("sort", "recent");
  return params.size ? "?" + params.toString() : "";
}

export function filterQuestions(questions: Question[], filters: Filters) {
  const { query, topicFilter, statusFilter, sourceFilter, outcomeFilter, sortOrder } = filters;
  const needle = query.trim().toLowerCase();
  const matches = questions.filter((q) => {
    const searchable = `${q.title} ${q.source_tag ?? ""} ${q.topics.join(" ")} ${q.course_outcome ?? ""}`.toLowerCase();
    return (
      searchable.includes(needle) &&
      (topicFilter === ALL_TOPICS || q.topics.includes(topicFilter)) &&
      (statusFilter === ALL_STATUS || q.status === statusFilter) &&
      (sourceFilter === ALL_SOURCES || (sourceFilter === ESE_ONLY ? getSourceGroup(q.source_tag)?.startsWith("exam-") : getSourceGroup(q.source_tag) === sourceFilter)) &&
      (outcomeFilter === ALL_OUTCOMES || (q.marks == null ? q.course_outcome : String(q.marks)) === outcomeFilter)
    );
  });
  return sortOrder === "sheet" ? matches.sort(compareQuestionOrder) : matches;
}
