"use client";

import { useRef, useState } from "react";
import ArrowIcon from "./arrow-icon";
import { InstagramAvatar } from "./main-nav";
import { menu } from "./menu-data";

// Mobilní menu: stejné skupiny jako na počítači (Ceník, Studio, Péče) jako akordeon, Kontakt, Instagram a rezervace.
type GroupKey = "prices" | "studio" | "care";

export default function MobileMenu({ lang, switchHref, bookingHref, homeHref }: {
  lang: "cs" | "en"; switchHref: string; bookingHref: string; homeHref?: string;
}) {
  const t = menu[lang];
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState<GroupKey | null>(null);
  const close = () => dialog.current?.close();

  // Nadpis skupiny otevírá stránku, tlačítko „+“ vedle něj rozbalí podnabídku.
  const group = (key: GroupKey, label: string, href: string, body: React.ReactNode) => {
    const isOpen = open === key;
    return <div className={`mobile-acc-group ${isOpen ? "is-open" : ""}`}>
      <div className="mobile-acc-row">
        <a href={href} className="mobile-acc-link" onClick={close}>{label.toLowerCase()}</a>
        <button type="button" className="mobile-acc-toggle" aria-expanded={isOpen} aria-controls={`mobile-acc-${key}`} aria-label={t.open(label.toLowerCase())} onClick={() => setOpen(isOpen ? null : key)}>
          <b aria-hidden="true">+</b>
        </button>
      </div>
      <div id={`mobile-acc-${key}`} className="mobile-acc-body" hidden={!isOpen}>{body}</div>
    </div>;
  };
  const sub = (label: string, href: string) => <a key={href + label} href={href} onClick={close}><span>{label}</span><ArrowIcon /></a>;

  return <>
    <button ref={trigger} className="mobile-menu-trigger" aria-haspopup="dialog" aria-controls="mobile-navigation" onClick={() => dialog.current?.showModal()}>MENU</button>
    <dialog ref={dialog} id="mobile-navigation" className="mobile-navigation" aria-label={lang === "cs" ? "Hlavní navigace" : "Main navigation"} onClose={() => { setOpen(null); trigger.current?.focus(); }}>
      <div className="mobile-navigation-top">
        <a href={homeHref ?? (lang === "cs" ? "/" : "/en")} onClick={close} className="brand" aria-label="Black Lotus"><span className="brand-monogram" aria-hidden="true" /><span>BLACK LOTUS</span></a>
        <div className="mobile-navigation-controls">
          <a href={switchHref} className="lang-switch" hrefLang={lang === "cs" ? "en" : "cs"} aria-label={lang === "cs" ? "Switch to English" : "Přepnout do češtiny"}><span className={lang === "cs" ? "active-language" : ""}>CZ</span> / <span className={lang === "en" ? "active-language" : ""}>EN</span></a>
          <button autoFocus type="button" className="mobile-menu-close" onClick={close} aria-label={lang === "cs" ? "Zavřít menu" : "Close menu"}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" /></svg></button>
        </div>
      </div>
      <nav className="mobile-navigation-links mobile-acc">
        {group("prices", t.prices.label, t.prices.href, <>
          <p className="mobile-acc-title">{t.prices.zonesTitle}</p>
          {t.prices.zones.map(z => sub(z.label, z.href))}
          <p className="mobile-acc-title">{t.prices.beforeTitle}</p>
          {t.prices.before.map(l => sub(l.label, l.href))}
          <div className="mobile-acc-foot"><a href={t.prices.gift.href} onClick={close}>{t.prices.gift.label.toUpperCase()} <ArrowIcon /></a></div>
        </>)}
        {group("studio", t.studio.label, t.studio.href, <>
          {t.studio.links.map(l => sub(l.label, l.href))}
        </>)}
        {group("care", t.care.label, t.care.href, <>
          {t.care.links.map(l => sub(l.label, l.href))}
          <p className="mobile-acc-title">{t.care.articlesTitle}</p>
          {t.care.articles.map(a => sub(a.label, a.href))}
          <div className="mobile-acc-foot"><a href={t.care.allArticles.href} onClick={close}>{t.care.allArticles.label} <ArrowIcon /></a></div>
        </>)}
        <a className="mobile-acc-head" href={t.contact.href} onClick={close}><span>{t.contact.label.toLowerCase()}</span><ArrowIcon /></a>
      </nav>
      <div className="mobile-ig">
        <p className="mobile-acc-title">{t.studio.workTitle}</p>
        <div>{t.instagram.map(ig => <a key={ig.href} href={ig.href} target="_blank" rel="noopener noreferrer"><InstagramAvatar avatar={ig.avatar} /><span>{ig.handle}</span></a>)}</div>
      </div>
      <a className="button button-dark mobile-navigation-book" href={bookingHref} onClick={close}>{t.bookLong}<ArrowIcon /></a>
    </dialog>
  </>;
}
