"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Vodorovný pás recenzí: posun prstem / kolečkem a šipkami ← →. Bez knihoven.
export default function ReviewsTrack({ children, prevLabel, nextLabel, allHref, allLabel }: { children: ReactNode; prevLabel: string; nextLabel: string; allHref: string; allLabel: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { el.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  const move = (dir: 1 | -1) => {
    const el = list.current;
    const cards = el ? Array.from(el.children) as HTMLElement[] : [];
    if (!el || cards.length < 2) return;
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    const index = Math.max(0, Math.min(cards.length - 1, Math.round(el.scrollLeft / step) + dir));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: index * step, behavior: reduce ? "auto" : "smooth" });
  };

  return <>
    <ul className="reviews-list" ref={list}>{children}</ul>
    <div className="reviews-foot">
      <div className="reviews-arrows" hidden={edge.start && edge.end}>
        <button type="button" onClick={() => move(-1)} disabled={edge.start} aria-label={prevLabel}>←</button>
        <button type="button" onClick={() => move(1)} disabled={edge.end} aria-label={nextLabel}>→</button>
      </div>
      <a className="text-link" href={allHref} target="_blank" rel="noopener noreferrer">{allLabel}</a>
    </div>
  </>;
}
