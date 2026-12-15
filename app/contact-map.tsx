"use client";

import ArrowIcon from "./arrow-icon";
import { saveConsent, useConsent } from "./consent";

// Mapa Google na stránce Kontakt. Načte se jen se souhlasem „Mapy a externí obsah“ (viz consent.ts);
// bez souhlasu je místo ní adresa a dvě tlačítka. Klíč Google ani platba nejsou potřeba.
const EMBED = "https://www.google.com/maps?q=Black+Lotus+Piercing,+Petrohradsk%C3%A1+388%2F22,+101+00+Praha+10&z=16&output=embed";

export default function ContactMap({ lang, mapUrl }: { lang: "cs" | "en"; mapUrl: string }) {
  const consent = useConsent();
  const cs = lang === "cs";
  if (consent?.maps) {
    return <div className="ct-map"><iframe src={EMBED} title={cs ? "Mapa: Black Lotus, Petrohradská 388/22, Praha 10" : "Map: Black Lotus, Petrohradská 388/22, Prague 10"} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>;
  }
  return <div className="ct-map is-placeholder">
    <div>
      <p className="ct-map-address">Petrohradská 388/22, {cs ? "Praha 10" : "Prague 10"}</p>
      <p className="ct-map-note">{cs ? "Mapa Google se zobrazí po povolení cookies pro mapy." : "The Google map appears once you allow cookies for maps."}</p>
      <div className="ct-map-actions">
        <button type="button" className="button button-dark" onClick={() => saveConsent({ maps: true, analytics: consent?.analytics ?? false })}>{cs ? "ZOBRAZIT MAPU" : "SHOW MAP"}</button>
        <a className="button" href={mapUrl} target="_blank" rel="noopener noreferrer">{cs ? "OTEVŘÍT V GOOGLE MAPS" : "OPEN IN GOOGLE MAPS"} <ArrowIcon /></a>
      </div>
    </div>
  </div>;
}
