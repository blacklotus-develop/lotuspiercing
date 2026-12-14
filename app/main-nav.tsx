"use client";

import { useEffect, useRef, useState } from "react";
import ArrowIcon from "./arrow-icon";
import { menu, type MenuContent, type MenuLang } from "./menu-data";

/*
 * Hlavní menu na počítači: CENÍK ▾ · STUDIO ▾ · PÉČE ▾ · KONTAKT.
 * Panel se otevře najetím myší (s myší/touchpadem) nebo kliknutím na šipku vedle položky.
 * Samotná položka zůstává odkazem na svou stránku. Zavírá se klávesou Esc, klikem mimo panel nebo odjetím myší.
 * Obrázky v panelech se načtou až při prvním otevření (panel je do té doby skrytý).
 */

type PanelKey = "prices" | "studio" | "care";

const Chevron = () => <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>;

export function InstagramAvatar({ avatar }: { avatar: string }) {
  if (avatar === "studio") return <span className="ig-avatar ig-avatar-studio" aria-hidden="true"><span className="brand-monogram" /></span>;
  return <img className="ig-avatar" src={avatar} alt="" width={56} height={56} loading="lazy" decoding="async" />;
}

export default function MainNav({ lang }: { lang: MenuLang }) {
  const t: MenuContent = menu[lang];
  const [open, setOpen] = useState<PanelKey | null>(null);
  const [zone, setZone] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  const root = useRef<HTMLDivElement>(null);
  const toggles = useRef<Partial<Record<PanelKey, HTMLButtonElement | null>>>({});

  const canHover = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const show = (key: PanelKey | null) => { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setOpen(key), key ? 90 : 0); };
  const hide = () => { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setOpen(null), 220); };
  const keep = () => window.clearTimeout(timer.current);
  const close = () => { window.clearTimeout(timer.current); setOpen(null); };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { const btn = toggles.current[open]; close(); btn?.focus(); } };
    const onDown = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) close(); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onDown); };
  }, [open]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const item = (key: PanelKey, label: string, href: string) => (
    <li className={open === key ? "is-open" : undefined} onMouseEnter={() => canHover() && show(key)}>
      <a href={href} className="main-nav-link" onClick={close}>{label}</a>
      <button type="button" ref={el => { toggles.current[key] = el; }} className="main-nav-toggle" aria-expanded={open === key} aria-controls={`mega-${key}-${lang}`} aria-label={t.open(label.toLowerCase())}
        onClick={() => { window.clearTimeout(timer.current); setOpen(open === key ? null : key); }}><Chevron /></button>
    </li>
  );
  const z = t.prices.zones[zone];

  return <div className="main-nav" ref={root} onMouseLeave={() => canHover() && hide()} onMouseEnter={keep} onBlur={e => { if (!root.current?.contains(e.relatedTarget as Node)) close(); }}>
    <nav aria-label={lang === "cs" ? "Hlavní navigace" : "Main navigation"}>
      <ul className="main-nav-list">
        {item("prices", t.prices.label, t.prices.href)}
        {item("studio", t.studio.label, t.studio.href)}
        {item("care", t.care.label, t.care.href)}
        <li onMouseEnter={() => canHover() && hide()}><a href={t.contact.href} className="main-nav-link">{t.contact.label}</a></li>
      </ul>
    </nav>

    {/* CENÍK */}
    <div id={`mega-prices-${lang}`} className="mega" onMouseEnter={keep} hidden={open !== "prices"}>
      <div className="mega-inner frame mega-grid-prices">
        <div className="mega-zones">
          <p className="mega-title">{t.prices.zonesTitle}</p>
          <ul>{t.prices.zones.map((item, i) => <li key={item.label}><a href={item.href} className={zone === i ? "is-active" : undefined} onMouseEnter={() => setZone(i)} onFocus={() => setZone(i)} onClick={close}><small>{String(i + 1).padStart(2, "0")}</small><span>{item.label}</span><ArrowIcon /></a></li>)}</ul>
        </div>
        <div className="mega-links">
          <p className="mega-title">{t.prices.beforeTitle}</p>
          {t.prices.before.map(l => <a key={l.href} href={l.href} onClick={close}><strong>{l.label} <ArrowIcon /></strong><small>{l.note}</small></a>)}
        </div>
        <div className="mega-preview">
          <div className="mega-photos">{t.prices.zones.map((item, i) => <img key={item.label} src={item.img} alt="" width={640} height={480} loading="lazy" decoding="async" className={zone === i ? "is-visible" : undefined} />)}</div>
          <div className="mega-preview-caption"><span>{z.label.toLowerCase()}</span><a href={z.href} onClick={close}>{t.prices.showPrices} <ArrowIcon /></a></div>
          <p>{z.examples}</p>
        </div>
        <div className="mega-foot">
          <a href={t.prices.href} className="button button-dark" onClick={close}>{t.prices.all} <ArrowIcon /></a>
          <a href={t.prices.gift.href} className="mega-gift" onClick={close}><img src="/assets/menu/gift.webp" alt="" width={88} height={54} loading="lazy" decoding="async" /><span><strong>{t.prices.gift.label}</strong><small>{t.prices.gift.note}</small></span><ArrowIcon /></a>
        </div>
      </div>
    </div>

    {/* STUDIO */}
    <div id={`mega-studio-${lang}`} className="mega" onMouseEnter={keep} hidden={open !== "studio"}>
      <div className="mega-inner frame mega-grid-split">
        <div>
          <p className="mega-title">{t.studio.title}</p>
          <div className="mega-pairs">{t.studio.links.map(l => <a key={l.href} href={l.href} onClick={close}><strong>{l.label} <ArrowIcon /></strong><small>{l.note}</small></a>)}</div>
        </div>
        <div>
          <p className="mega-title">{t.studio.workTitle}</p>
          <div className="mega-ig">{t.instagram.map(ig => <a key={ig.href} href={ig.href} target="_blank" rel="noopener noreferrer" onClick={close}><InstagramAvatar avatar={ig.avatar} /><span><strong>{ig.handle}</strong><small>{ig.note}</small></span><ArrowIcon /></a>)}</div>
        </div>
      </div>
    </div>

    {/* PÉČE */}
    <div id={`mega-care-${lang}`} className="mega" onMouseEnter={keep} hidden={open !== "care"}>
      <div className="mega-inner frame mega-grid-split">
        <div>
          <p className="mega-title">{t.care.title}</p>
          <div className="mega-pairs">{t.care.links.map(l => <a key={l.href} href={l.href} onClick={close}><strong>{l.label} <ArrowIcon /></strong><small>{l.note}</small></a>)}</div>
        </div>
        <div>
          <p className="mega-title">{t.care.articlesTitle}</p>
          <div className="mega-articles">{t.care.articles.map(a => <a key={a.href} href={a.href} onClick={close}><img src={a.img} alt="" width={64} height={64} loading="lazy" decoding="async" /><span><small>{a.tag}</small><strong>{a.label}</strong></span><ArrowIcon /></a>)}</div>
          <a href={t.care.allArticles.href} className="text-link" onClick={close}>{t.care.allArticles.label} <span><ArrowIcon /></span></a>
        </div>
      </div>
    </div>

    {open && <div className="mega-backdrop" aria-hidden="true" onClick={close} onMouseEnter={() => canHover() && hide()} />}
  </div>;
}
