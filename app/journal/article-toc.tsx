"use client";

import { useEffect, useState } from "react";

// Obsah článku: na počítači stojí vlevo vedle textu a zvýrazní část, kterou právě čtete.
// Na telefonu je to rozbalovací blok před textem.
export default function ArticleToc({ label, items }: { label: string; items: [string, string][] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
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

  // Na telefonu: nejdřív zavřít obsah, pak teprve sjet na vybranou část (jinak by se cíl posunul).
  const pickMobile = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const id = event.currentTarget.getAttribute("href")?.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    event.preventDefault();
    document.querySelector<HTMLDetailsElement>(".ar-toc-mobile")?.removeAttribute("open");
    history.replaceState(null, "", `#${id}`);
    requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const list = (onPick?: (event: React.MouseEvent<HTMLAnchorElement>) => void) => <ol>{items.map(([title, id], i) =>
    <li key={id}><a href={`#${id}`} className={active === id ? "is-active" : undefined} aria-current={active === id ? "true" : undefined} onClick={onPick}><span>{String(i + 1).padStart(2, "0")}</span>{title}</a></li>)}</ol>;

  return <>
    <nav className="ar-toc" aria-label={label}><p>{label}</p>{list()}</nav>
    <details className="ar-toc-mobile">
      <summary>{label} <i aria-hidden="true">+</i></summary>
      {list(pickMobile)}
    </details>
  </>;
}
