"use client";

import { useEffect, useState } from "react";

// Záložky sekcí na stránce Studio: lepí se pod hlavičkou webu (jako záložky v Ceníku)
// a zvýrazní sekci, která je právě na obrazovce.
export default function StudioTabs({ label, items }: { label: string; items: string[][] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const tabs = document.querySelector<HTMLElement>(".st-tabs");
      const line = (tabs?.getBoundingClientRect().bottom ?? 150) + 120;
      let current: string | null = null;
      for (const [, id] of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (frame) cancelAnimationFrame(frame); };
  }, [items]);

  // Na telefonu posunout aktivní záložku do viditelné části pásu.
  useEffect(() => {
    if (!active) return;
    const tab = document.querySelector<HTMLElement>(`.st-tabs a[href="#${active}"]`);
    const bar = tab?.parentElement;
    if (tab && bar && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: tab.offsetLeft - 14, behavior: "smooth" });
  }, [active]);

  return (
    <nav className="st-tabs" aria-label={label}>
      <div className="frame">
        {items.map(([name, id], index) => (
          <a key={id} href={`#${id}`} className={active === id ? "is-active" : undefined} aria-current={active === id ? "true" : undefined}>
            <span>{String(index + 1).padStart(2, "0")}</span>{name}
          </a>
        ))}
      </div>
    </nav>
  );
}
