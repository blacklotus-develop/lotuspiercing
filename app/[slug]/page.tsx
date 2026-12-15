import ArrowIcon from "../arrow-icon";
import JournalIndex from "../journal-index";
import PriceList from "../price-list";
import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import Link from "../native-link";
import { pageMetadata } from "../seo";
import { PageShell } from "../site";
import { CS_SLUG, keyFromCsSlug } from "../routes";
import StudioPage from "../studio-page";
import BookingPage from "../booking-page";
import CarePage from "../care-page";
import ContactPage from "../contact-page";
import CookiesPage from "../cookies-page";
import GiftCardOptions from "../gift-card-options";

const priceGroups = [
  {
    id: "ucho",
    label: "Ucho",
    description: "Základní šperk z titanu ASTM F-136 je součástí ceny.",
    items: [
      { name: "Lalůček", price: "od 1 200 Kč", note: "Cena za piercing jednoho lalůčku." },
      { name: "Helix", price: "od 1 400 Kč" },
      { name: "Rook", price: "od 1 400 Kč" },
      { name: "Tragus", price: "od 1 400 Kč" },
      { name: "Conch", price: "od 1 400 Kč" },
      { name: "Flat", price: "od 1 400 Kč" },
      { name: "Daith", price: "od 1 500 Kč" },
      { name: "Forward Helix", price: "od 1 500 Kč" },
      { name: "Industrial", price: "od 2 500 Kč" },
    ],
  },
  {
    id: "oblicej",
    label: "Obličej",
    description: "Základní šperk z titanu ASTM F-136 je součástí ceny.",
    items: [
      { name: "Rty", price: "od 1 400 Kč" },
      { name: "Nostril", price: "od 1 400 Kč" },
      { name: "Smile", price: "od 1 400 Kč" },
      { name: "Jazyk", price: "od 1 400 Kč" },
      { name: "Obočí", price: "od 1 400 Kč" },
      { name: "Bridge", price: "od 1 500 Kč" },
      { name: "Septum", price: "od 1 500 Kč" },
      { name: "Cheeky", price: "od 3 000 Kč" },
      { name: "High nostril 2×", price: "od 3 000 Kč" },
    ],
  },
  {
    id: "telo",
    label: "Tělo",
    description: "Základní šperk z titanu ASTM F-136 je součástí ceny.",
    items: [
      { name: "Pupík", price: "od 1 500 Kč" },
      { name: "Bradavka 1×", price: "od 1 500 Kč" },
      { name: "Bradavky 2×", price: "od 3 000 Kč" },
      { name: "Genitální piercing", price: "od 2 500 Kč" },
    ],
  },
  {
    id: "mikrodermal",
    label: "Mikrodermál",
    description: "Aplikace zahrnuje základní šperk. Odstranění je samostatná služba.",
    items: [
      { name: "Mikrodermál", price: "od 1 500 Kč" },
      { name: "Odstranění mikrodermálu", price: "700 Kč" },
    ],
  },
  {
    id: "surface",
    label: "Surface",
    description: "Základní šperk z titanu ASTM F-136 je součástí ceny.",
    items: [
      { name: "Surface piercing", price: "od 2 500 Kč" },
    ],
  },
  {
    id: "tunely",
    label: "Tunely",
    description: "Aplikace tunelů zahrnuje základní šperk.",
    items: [
      { name: "Aplikace tunelů", price: "od 2 000 Kč" },
      { name: "Roztahování tunelů o 2 mm", price: "od 500 Kč" },
    ],
  },
  {
    id: "doplnkove-sluzby",
    label: "Doplňkové služby",
    description: "Konzultace, výměny, čištění, anodizace, následná péče a dárkové poukazy.",
    items: [
      { name: "Konzultace", price: "200–300 Kč", note: "Klienti studia 200 Kč · externí klienti 300 Kč." },
      { name: "Výměna koncovky mikrodermálu", price: "300 Kč", note: "Cena nezahrnuje cenu šperku." },
      { name: "Výměna a zkrácení", price: "300 Kč", note: "Cena nezahrnuje cenu šperku." },
      { name: "Čištění piercingu", price: "300 Kč" },
      { name: "Anodizace", price: "200 Kč", note: "Změna barvy jednoho titanového šperku." },
      { name: "Aftercare sprej", price: "250 Kč" },
      { name: "Dárkové poukazy", price: "od 1 000 Kč", note: "Fyzická nebo digitální podoba." },
    ],
  },
];


function Cenik() {
  return <PageShell lang="cs" slug="cenik" eyebrow="02 / CENÍK" title={<>CENÍK<br />PIERCINGU.</>} intro="Konečná cena vždy záleží na vybraném šperku. Uvedené ceny zahrnují základní šperk z prvotřídního titanu ASTM F-136 s vnitřním závitem, pokud není uvedeno jinak.">
    <section className="sub-section frame price-browser-section"><PriceList groups={priceGroups} labels={{ tabs: "NAVIGACE", item: "POLOŽKA", service: "SLUŽBA", price: "CENA / CZK", diagram: "ANATOMIE / SCHÉMA" }} /><p className="price-note">Před aplikací vždy potvrdíme výběr šperku i konečnou cenu. U základních piercingů je titanový šperk ASTM F-136 součástí uvedené ceny.</p></section>
    <section className="booking-band frame"><p>[ KONZULTACE JE SOUČÁSTÍ APLIKACE ]</p><h2>Nejste si jistí,<br />co vám vyhovuje?</h2><Link href="/rezervace" className="button button-light">REZERVOVAT TERMÍN <ArrowIcon /></Link></section>
  </PageShell>;
}

function Care() {
  return <CarePage lang="cs" />;
}

function Journal() {
  return <PageShell lang="cs" slug="journal" eyebrow="05 / ČLÁNKY" title={<><span>POZNÁMKY</span><br />Z PRAXE.</>} intro="Praktické informace bez mýtů — o materiálech, hojení, anatomii a bezpečném rozhodování."><JournalIndex lang="cs" /></PageShell>;
}

function Contact() {
  return <ContactPage lang="cs" />;
}

function Booking() {
  return <BookingPage lang="cs" />;
}

function GiftCard() {
  return <PageShell lang="cs" slug="gift-card" eyebrow="08 / DÁRKOVÝ POUKAZ" title={<>DÁREK,<br />KTERÝ ZŮSTANE.</>} intro="Dárkový poukaz Black Lotus objednáte v našem e-shopu, v tištěné nebo digitální podobě.">
    <GiftCardOptions lang="cs" />
  </PageShell>;
}

const pages: Record<string, () => React.ReactNode> = { studio: () => <StudioPage lang="cs" />, cenik: Cenik, care: Care, journal: Journal, contact: Contact, booking: Booking, "gift-card": GiftCard, cookies: () => <CookiesPage lang="cs" /> };

// Заголовок и описание каждой страницы для Google и соцсетей.
const seo: Record<string, { title: string; description: string }> = {
  studio: {
    title: "Piercingové studio Praha – tým a sterilizace | Black Lotus",
    description: "Piercingové studio v Praze od roku 2015. Seznamte se s piercery Alexem a Maky, s naším postupem sterilizace a s tím, jak probíhá návštěva.",
  },
  cenik: {
    title: "Ceník piercingu Praha – ucho, nos, septum | Black Lotus",
    description: "Ceny piercingu v Praze: ucho, helix, nos, septum, pupík i dermál. Základní šperk z implantátového titanu je u standardních aplikací v ceně.",
  },
  care: {
    title: "Péče o piercing a doba hojení | Black Lotus Piercing Praha",
    description: "Jak pečovat o nový piercing, jak dlouho se hojí ucho, nos, septum či pupík a co je při hojení normální. Pravidla pro nezletilé a časté otázky.",
  },
  journal: {
    title: "Články o piercingu – hojení, šperky, péče | Black Lotus",
    description: "Praktické články o piercingu bez mýtů: titan vs. ocel, co je normální při hojení, výměna prvního šperku, piercing u nezletilých a první návštěva.",
  },
  contact: {
    title: "Kontakt – piercingové studio v Praze | Black Lotus",
    description: "Petrohradská 388/22, Praha. Tramvaj Nádraží Vršovice 5 minut pěšky. Telefon +420 777 547 240, e-mail, Instagram a online rezervace termínu.",
  },
  booking: {
    title: "Rezervace piercingu online | Black Lotus Piercing Praha",
    description: "Rezervujte si termín piercingu online. Vyberte si Alexe, Maky nebo kohokoliv z nás a čas, který vám vyhovuje. Konzultace je součástí aplikace.",
  },
  cookies: {
    title: "Zásady cookies | Black Lotus Piercing Praha",
    description: "Jaké soubory cookies používá web Black Lotus Piercing, k čemu slouží a jak změnit svůj souhlas.",
  },
  "gift-card": {
    title: "Dárkový poukaz na piercing Praha | Black Lotus",
    description: "Darujte piercing nebo šperk. Dárkový poukaz Black Lotus od 1 000 Kč, tištěný nebo digitální, s platností 3 měsíce. Objednávka v e-shopu.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const key = keyFromCsSlug(slug);
  const page = key && seo[key];
  if (!key || !page) return {};
  return pageMetadata({ lang: "cs", cs: `/${slug}`, en: `/en/${key}`, ...page });
}

export function generateStaticParams() { return [...Object.keys(pages).map(key => CS_SLUG[key]), "piercing", "work"].map(slug => ({ slug })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; if (slug === "piercing") permanentRedirect("/cenik"); if (slug === "work") permanentRedirect("/studio"); const key = keyFromCsSlug(slug); const render = key ? pages[key] : undefined; if (!render) notFound(); return render(); }
