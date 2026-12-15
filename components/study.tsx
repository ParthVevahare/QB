"use client";
import {
  Bookmark,
  Check,
  Circle,
  CircleDashed,
  Pause,
  Play,
} from "lucide-react";
import { animateLandscape } from "./landscape";
import { useEffect, useRef, useState } from "react";
import { STATUS_LABEL, type Question, type Status } from "@/lib/questions";

export function SaveButton({
  item,
  toggle,
}: {
  item: Question;
  toggle: () => void;
}) {
  return (
    <button
      className="icon-btn bookmark"
      onClick={toggle}
      aria-pressed={item.bookmarked}
      aria-label={"Bookmark " + item.source_tag}
      title={item.bookmarked ? "Remove bookmark" : "Bookmark question"}
    >
      <Bookmark
        size={19}
        fill={item.bookmarked ? "currentColor" : "none"}
        aria-hidden
      />
    </button>
  );
}

export function Progress({
  item,
  change,
}: {
  item: Question;
  change: (s: Status) => void;
}) {
  const Icon = { unsolved: Circle, attempted: CircleDashed, solved: Check }[
    item.status
  ];
  return (
    <label className={"progress-picker " + item.status}>
      <Icon size={16} aria-hidden />
      <select
        aria-label={"Progress for " + item.source_tag}
        value={item.status}
        onChange={(e) => change(e.target.value as Status)}
      >
        {Object.entries(STATUS_LABEL).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Sky() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => animateLandscape(scene.current!, canvas.current!), []);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const layer = scene.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function sync() {
      layer.dataset.play = String(
        visible && !document.hidden && !paused && !reduce.matches,
      );
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(layer);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
    };
  }, [paused]);
  const Icon = paused ? Play : Pause;
  return (
    <>
      <div className="sky" ref={scene} aria-hidden>
        <div className="light" />
        <div className="ridge">
          <canvas ref={canvas} width={1280} height={427} />
        </div>
      </div>
      <button
        className="motion"
        aria-label={paused ? "Play landscape" : "Pause landscape"}
        title={paused ? "Play landscape" : "Pause landscape"}
        onClick={() => setPaused(!paused)}
      >
        <Icon size={14} aria-hidden />
      </button>
    </>
  );
}
