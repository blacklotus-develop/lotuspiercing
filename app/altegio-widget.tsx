"use client";

import { useEffect } from "react";

/*
 * Rezervační okno Altegio. Skript Altegio ukládá vlastní cookie, proto ho nenačítáme
 * hned s otevřením stránky, ale až ve chvíli, kdy návštěvník klikne na tlačítko rezervace
 * (odkazy s třídou ms_booking). Pak se okno otevře přímo na stránce.
 * Když se skript nenačte, otevře se rezervace Altegio v nové záložce.
 */
const SRC = "https://w571820.alteg.io/widgetJS";

let loading: Promise<void> | null = null;
const loadWidget = () => loading ??= new Promise<void>((resolve, reject) => {
  const script = document.createElement("script");
  script.src = SRC;
  script.async = true;
  script.onload = () => resolve();
  script.onerror = () => { loading = null; reject(new Error("Altegio widget failed to load")); };
  document.body.appendChild(script);
});

export default function AltegioWidget() {
  useEffect(() => {
    let ready = false;
    const onClick = (event: MouseEvent) => {
      if (ready || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>("a.ms_booking");
      if (!link) return;
      event.preventDefault();
      event.stopPropagation();
      loadWidget()
        // Skript si po načtení připojí vlastní obsluhu tlačítek; klik proto zopakujeme.
        .then(() => { ready = true; setTimeout(() => link.click(), 50); })
        .catch(() => window.open(link.href, "_blank", "noopener"));
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
