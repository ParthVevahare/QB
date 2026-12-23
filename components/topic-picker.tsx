import { useMemo, useRef, useState } from "react";
import { Check, ChevronDown, ChevronRight, X } from "lucide-react";
import { ALL_TOPICS } from "@/lib/question-filters";
import { getSourceGroupOrder, type Question } from "@/lib/questions";

function indexTopics(questions: Question[]) {
  const totals = new Map<string, { solved: number; total: number }>();
  const units = new Map<string, Map<string, { solved: number; total: number }>>();
  for (const q of questions) {
    const unit = q.id.startsWith("ep-") || q.id.startsWith("am1-") || q.unit === q.kind ? q.papers[0] : q.unit;
    for (const name of new Set(q.topics)) {
      const count = totals.get(name) ?? { solved: 0, total: 0 };
      count.total++;
      if (q.status === "solved") count.solved++;
      totals.set(name, count);
      if (!units.has(unit)) units.set(unit, new Map());
      const topics = units.get(unit)!;
      const local = topics.get(name) ?? { solved: 0, total: 0 };
      local.total++;
      if (q.status === "solved") local.solved++;
      topics.set(name, local);
    }
  }
  const names = [...totals.keys()].sort((a, b) => a.localeCompare(b));
  const groups = [...units].sort(([a], [b]) => getSourceGroupOrder(a) - getSourceGroupOrder(b));
  return { totals, names, groups };
}

export function TopicPicker({ questions, value, onChange, groupLabel = "By unit" }: {
  questions: Question[];
  groupLabel?: string;
  value: string;
  onChange: (topic: string, group?: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [flat, setFlat] = useState(false);
  const [search, setSearch] = useState("");
  const { totals, names, groups } = useMemo(() => indexTopics(questions), [questions]);
  const query = search.trim().toLowerCase();
  const matches = names.filter(name => name.toLowerCase().includes(query));
  const active = totals.get(value);

  function option(name: string, group?: string, count = totals.get(name)) {
    return (
      <button key={name} type="button" aria-pressed={value === name}
        onClick={() => { onChange(name, group); dialog.current?.close(); }}>
        <span>{name}</span>
        {value === name && <Check size={16} aria-hidden />}
        {count && <small>{count.solved}/{count.total}<span className="visually-hidden"> completed</span></small>}
      </button>
    );
  }

  return (
    <div className="topic-select-wrap">
      <button type="button" className="topic-trigger" aria-haspopup="dialog"
        aria-label={`Filter by topic, ${value}`} onClick={() => dialog.current?.showModal()}>
        <span>{value}</span>
        {active && <small>{active.solved}/{active.total}<span className="visually-hidden"> completed</span></small>}
        <ChevronDown size={16} aria-hidden />
      </button>
      <dialog ref={dialog} className="topic-picker" aria-label="Filter by topic"
        onClose={() => setSearch("")}
        onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
        <div className="topic-head">
          <strong>Filter by topic</strong>
          <button type="button" aria-label="Close topics" onClick={() => dialog.current?.close()}><X size={18} /></button>
          <input type="search" aria-label="Find a topic" placeholder="Find a topic or section…"
            value={search} onChange={e => setSearch(e.target.value)} />
          <div>
            <button type="button" aria-pressed={!flat} onClick={() => setFlat(false)}>{groupLabel}</button>
            <button type="button" aria-pressed={flat} onClick={() => setFlat(true)}>Flat list</button>
          </div>
          <small>Completed</small>
        </div>
        <div className="topic-list" key={String(flat) + query}>
          {option(ALL_TOPICS)}
          {flat ? matches.map(name => option(name)) : groups.map(([unit, topics]) => {
            const children = (unit.toLowerCase().includes(query) ? names : matches).filter(name => topics.has(name));
            if (!children.length) return null;
            return (
              <details key={unit} open={!!query || groups.length === 1 || topics.has(value)}>
                <summary><ChevronRight size={16} aria-hidden />{unit}<small>{children.length} {children.length === 1 ? "topic" : "topics"}</small></summary>
                <div>{children.map(name => option(name, unit, topics.get(name)))}</div>
              </details>
            );
          })}
          {!matches.length && (flat || !groups.some(([unit]) => unit.toLowerCase().includes(query))) &&
            <p role="status">No topics found. Try another name or number.</p>}
        </div>
      </dialog>
    </div>
  );
}
