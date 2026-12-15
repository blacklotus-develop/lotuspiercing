"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Link from "./native-link";
import { OPEN_SETTINGS, saveConsent, useConsent } from "./consent";

const copy = {
  cs: {
    title: "SOUBORY COOKIES",
    text: "Tento web používá soubory cookies. Nezbytné cookies zajišťují jeho správné fungování, ostatní používáme jen s vaším souhlasem. Svou volbu můžete kdykoli změnit.",
    more: "Více informací", moreHref: "/cookies",
    accept: "PŘIJMOUT VŠE", reject: "ODMÍTNOUT", settings: "NASTAVENÍ", save: "ULOŽIT VOLBU",
    settingsTitle: "NASTAVENÍ COOKIES", always: "VŽDY ZAPNUTÉ",
    groups: {
      necessary: ["Nezbytné", "Uložení vaší volby a základní fungování webu. Nelze je vypnout."],
      maps: ["Mapy a externí obsah", "Mapa Google na stránce Kontakt."],
      analytics: ["Analytika", "Anonymní měření návštěvnosti, které nám pomáhá web zlepšovat."],
    },
  },
  en: {
    title: "COOKIES",
    text: "This website uses cookies. Essential cookies keep it working properly; we use others only with your consent. You can change your choice at any time.",
    more: "More information", moreHref: "/en/cookies",
    accept: "ACCEPT ALL", reject: "REJECT", settings: "SETTINGS", save: "SAVE CHOICE",
    settingsTitle: "COOKIE SETTINGS", always: "ALWAYS ON",
    groups: {
      necessary: ["Essential", "Remembering your choice and basic website functions. They cannot be switched off."],
      maps: ["Maps and external content", "The Google map on the Contact page."],
      analytics: ["Analytics", "Anonymous visitor statistics that help us improve the website."],
    },
  },
};

// Panel se souhlasem: dole vlevo, stránku neblokuje. Zobrazí se, dokud návštěvník nevybere,
// nebo po kliknutí na „Nastavení cookies“ v patičce.
export default function CookieBanner() {
  const consent = useConsent();
  const pathname = usePathname() ?? "/";
  const t = copy[pathname === "/en" || pathname.startsWith("/en/") ? "en" : "cs"];
  const [settings, setSettings] = useState(false);
  const [forced, setForced] = useState(false);
  const [maps, setMaps] = useState(true);
  const [analytics, setAnalytics] = useState(true);

  const latest = useRef(consent);
  useEffect(() => { latest.current = consent; }, [consent]);

  // Otevřít nastavení s přepínači podle dosavadní volby (poprvé je vše vypnuté — předem zaškrtnutý souhlas neplatí).
  const openSettings = () => {
    setMaps(latest.current?.maps ?? false);
    setAnalytics(latest.current?.analytics ?? false);
    setSettings(true);
  };

  useEffect(() => {
    const open = () => { setForced(true); setMaps(latest.current?.maps ?? false); setAnalytics(latest.current?.analytics ?? false); setSettings(true); };
    window.addEventListener(OPEN_SETTINGS, open);
    return () => window.removeEventListener(OPEN_SETTINGS, open);
  }, []);

  if (consent === undefined || (consent !== null && !forced)) return null;

  const done = (value: { maps: boolean; analytics: boolean }) => { saveConsent(value); setForced(false); setSettings(false); };
  const row = (key: "maps" | "analytics", on: boolean, set: (v: boolean) => void) =>
    <label className="cookie-group"><span><b>{t.groups[key][0]}</b><small>{t.groups[key][1]}</small></span>
      <input type="checkbox" role="switch" checked={on} onChange={(e) => set(e.target.checked)} /><i aria-hidden="true" /></label>;

  return (
    <div className="cookie-panel" role="dialog" aria-modal="false" aria-labelledby="cookie-title">
      {!settings ? <>
        <p id="cookie-title" className="cookie-title">{t.title}</p>
        <p className="cookie-text">{t.text} <Link href={t.moreHref}>{t.more}</Link></p>
        <div className="cookie-actions">
          <button type="button" className="cookie-btn is-dark" onClick={() => done({ maps: true, analytics: true })}>{t.accept}</button>
          <button type="button" className="cookie-btn" onClick={() => done({ maps: false, analytics: false })}>{t.reject}</button>
          <button type="button" className="cookie-link" onClick={openSettings}>{t.settings}</button>
        </div>
      </> : <>
        <p id="cookie-title" className="cookie-title">{t.settingsTitle}</p>
        <div className="cookie-group is-locked"><span><b>{t.groups.necessary[0]}</b><small>{t.groups.necessary[1]}</small></span><em>{t.always}</em></div>
        {row("maps", maps, setMaps)}
        {row("analytics", analytics, setAnalytics)}
        <div className="cookie-actions is-settings">
          <button type="button" className="cookie-btn is-dark" onClick={() => done({ maps, analytics })}>{t.save}</button>
          <button type="button" className="cookie-btn" onClick={() => done({ maps: true, analytics: true })}>{t.accept}</button>
          <Link href={t.moreHref} className="cookie-link">{t.more}</Link>
        </div>
      </>}
    </div>
  );
}

// Odkaz v patičce, který znovu otevře nastavení.
export function CookieSettingsButton({ label, className = "footer-cookie-button" }: { label: string; className?: string }) {
  return <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS))}>{label}</button>;
}
