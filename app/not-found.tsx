import type { Metadata } from "next";
import ArrowIcon from "./arrow-icon";
import Link from "./native-link";
import { PageShell } from "./site";

export const metadata: Metadata = { title: "Stránka nebyla nalezena | Black Lotus Piercing Studio", robots: { index: false } };

// Stránka 404 (neexistující adresa). Je jedna pro češtinu i angličtinu, proto jsou odkazy dvojjazyčné.
const links = [
  ["Hlavní stránka", "HOME", "/"],
  ["Ceník", "PRICES", "/cenik"],
  ["Studio", "STUDIO", "/studio"],
  ["Péče o piercing", "AFTERCARE", "/pece"],
  ["Články", "JOURNAL", "/clanky"],
  ["Kontakt", "CONTACT", "/kontakt"],
  ["English version", "ENGLISH", "/en"],
];

export default function NotFound() {
  return <PageShell lang="cs" slug="not-found" eyebrow="404 / NENALEZENO" title={<>STRÁNKA<br />NENALEZENA.</>} intro="Tato stránka neexistuje nebo byla přesunuta. This page doesn't exist or has moved.">
    <section className="st-section frame nf">
      <div className="st-head">
        <div><p className="st-label">KAM DÁL / WHERE NEXT</p><h2>Kam dál?</h2></div>
        <p>Vyberte stránku níže nebo se vraťte na hlavní stránku. Choose a page below or go back to the homepage.</p>
      </div>
      <div className="ct-rows">{links.map(([label, en, href], i) =>
        <Link key={href} href={href} className="ct-row"><span>{String(i + 1).padStart(2, "0")}</span><strong>{label}</strong><b>{en} <ArrowIcon /></b></Link>)}
      </div>
    </section>
    <section className="booking-band frame st-cta">
      <p>REZERVACE / BOOKING</p>
      <h2>Hledáte volný termín?</h2>
      <p className="st-cta-text">Rezervujte si termín online. Book your appointment online.</p>
      <Link href="/rezervace" className="button button-light">REZERVOVAT TERMÍN <ArrowIcon /></Link>
    </section>
  </PageShell>;
}
