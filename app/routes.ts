/*
 * Adresy stránek. Uvnitř kódu má každá stránka anglický „klíč“ (care, journal…),
 * česká verze webu ale používá české adresy (/pece, /clanky…), anglická zůstává /en/care.
 * Staré adresy (/care, /journal/…) přesměrovává next.config.ts.
 */
export const CS_SLUG: Record<string, string> = {
  studio: "studio",
  cenik: "cenik",
  care: "pece",
  journal: "clanky",
  contact: "kontakt",
  booking: "rezervace",
  "gift-card": "darkovy-poukaz",
  cookies: "cookies",
};

/** Klíč stránky podle české adresy: "pece" → "care". */
export const keyFromCsSlug = (slug: string) => Object.keys(CS_SLUG).find(key => CS_SLUG[key] === slug);

/** Česká cesta pro klíč, i s pokračováním: "journal/abc" → "clanky/abc". */
export const csPath = (path: string) => {
  const [first, ...rest] = path.split("/");
  return [CS_SLUG[first] ?? first, ...rest].join("/");
};
