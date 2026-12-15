"use client";

import { useSyncExternalStore } from "react";

// Souhlas s cookies. Volba se ukládá v prohlížeči návštěvníka (localStorage), na server nic neposíláme.
// Skupiny: maps = mapa Google na stránce Kontakt, analytics = Google Analytics (až ho přidáme).
// Při změně textu zásad nebo nové skupině zvyšte VERSION — návštěvníci dostanou otázku znovu.
export type Consent = { maps: boolean; analytics: boolean };
const KEY = "bl-consent";
const VERSION = 1;
const CHANGE = "bl-consent-change";
export const OPEN_SETTINGS = "bl-consent-open";

let cache: { raw: string | null; value: Consent | null } = { raw: null, value: null };

function read(): Consent | null {
  let raw: string | null = null;
  try { raw = localStorage.getItem(KEY); } catch { return null; }
  if (raw === cache.raw) return cache.value;
  let value: Consent | null = null;
  try {
    const data = raw ? JSON.parse(raw) : null;
    if (data && data.v === VERSION) value = { maps: !!data.maps, analytics: !!data.analytics };
  } catch { value = null; }
  cache = { raw, value };
  return value;
}

export function saveConsent(consent: Consent) {
  try { localStorage.setItem(KEY, JSON.stringify({ v: VERSION, ...consent, at: new Date().toISOString() })); } catch { /* soukromý režim */ }
  window.dispatchEvent(new Event(CHANGE));
}

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE, callback);
  window.addEventListener("storage", callback);
  return () => { window.removeEventListener(CHANGE, callback); window.removeEventListener("storage", callback); };
}

// undefined = ještě nevíme (vykreslení na serveru), null = návštěvník zatím nevybral.
export function useConsent(): Consent | null | undefined {
  return useSyncExternalStore(subscribe, read, () => undefined);
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS));
}
