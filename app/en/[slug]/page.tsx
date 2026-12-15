import ArrowIcon from "../../arrow-icon";
import JournalIndex from "../../journal-index";
import PriceList from "../../price-list";
import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import Link from "../../native-link";
import { pageMetadata } from "../../seo";
import { PageShell } from "../../site";
import { csPath } from "../../routes";
import StudioPage from "../../studio-page";
import BookingPage from "../../booking-page";
import CarePage from "../../care-page";
import ContactPage from "../../contact-page";
import CookiesPage from "../../cookies-page";
import GiftCardOptions from "../../gift-card-options";

const priceGroups = [
  {
    id: "ear",
    label: "Ear",
    description: "Basic ASTM F-136 titanium jewelry is included in the price.",
    items: [
      { name: "Lobe", price: "from 1,200 CZK", note: "Price for one lobe piercing." },
      { name: "Helix", price: "from 1,400 CZK" },
      { name: "Rook", price: "from 1,400 CZK" },
      { name: "Tragus", price: "from 1,400 CZK" },
      { name: "Conch", price: "from 1,400 CZK" },
      { name: "Flat", price: "from 1,400 CZK" },
      { name: "Daith", price: "from 1,500 CZK" },
      { name: "Forward Helix", price: "from 1,500 CZK" },
      { name: "Industrial", price: "from 2,500 CZK" },
    ],
  },
  {
    id: "face",
    label: "Face",
    description: "Basic ASTM F-136 titanium jewelry is included in the price.",
    items: [
      { name: "Lip", price: "from 1,400 CZK" },
      { name: "Nostril", price: "from 1,400 CZK" },
      { name: "Smiley", price: "from 1,400 CZK" },
      { name: "Tongue", price: "from 1,400 CZK" },
      { name: "Eyebrow", price: "from 1,400 CZK" },
      { name: "Bridge", price: "from 1,500 CZK" },
      { name: "Septum", price: "from 1,500 CZK" },
      { name: "Cheeks", price: "from 3,000 CZK" },
      { name: "High nostril ×2", price: "from 3,000 CZK" },
    ],
  },
  {
    id: "body",
    label: "Body",
    description: "Basic ASTM F-136 titanium jewelry is included in the price.",
    items: [
      { name: "Navel", price: "from 1,500 CZK" },
      { name: "Nipple ×1", price: "from 1,500 CZK" },
      { name: "Nipples ×2", price: "from 3,000 CZK" },
      { name: "Genital piercing", price: "from 2,500 CZK" },
    ],
  },
  {
    id: "microdermal",
    label: "Microdermal",
    description: "Application includes basic jewelry. Removal is a separate service.",
    items: [
      { name: "Microdermal", price: "from 1,500 CZK" },
      { name: "Microdermal removal", price: "700 CZK" },
    ],
  },
  {
    id: "surface",
    label: "Surface",
    description: "Basic ASTM F-136 titanium jewelry is included in the price.",
    items: [
      { name: "Surface piercing", price: "from 2,500 CZK" },
    ],
  },
  {
    id: "tunnels",
    label: "Tunnels",
    description: "Tunnel insertion includes basic jewelry.",
    items: [
      { name: "Tunnel insertion", price: "from 2,000 CZK" },
      { name: "Stretching by 2 mm", price: "from 500 CZK" },
    ],
  },
  {
    id: "additional-services",
    label: "Additional services",
    description: "Consultations, jewelry changes, cleaning, anodising, aftercare and gift cards.",
    items: [
      { name: "Consultation", price: "200–300 CZK", note: "Studio clients 200 CZK · external clients 300 CZK." },
      { name: "Microdermal top change", price: "300 CZK", note: "Jewelry is not included in the price." },
      { name: "Jewelry change and downsizing", price: "300 CZK", note: "Jewelry is not included in the price." },
      { name: "Piercing cleaning", price: "300 CZK" },
      { name: "Anodising", price: "200 CZK", note: "Color change for one titanium piece." },
      { name: "Aftercare spray", price: "250 CZK" },
      { name: "Gift cards", price: "from 1,000 CZK", note: "Available digitally or in print." },
    ],
  },
];


function Cenik() {
  return <PageShell lang="en" slug="cenik" eyebrow="02 / PRICES" title={<>PIERCING<br />PRICE LIST.</>} intro="The final price always depends on the selected jewelry. Unless stated otherwise, prices include basic internally threaded ASTM F-136 implant-grade titanium jewelry.">
    <section className="sub-section frame price-browser-section"><PriceList groups={priceGroups} labels={{ tabs: "NAVIGATION", item: "ITEM", service: "SERVICE", price: "PRICE / CZK", diagram: "ANATOMY / DIAGRAM" }} /><p className="price-note">We always confirm the jewelry selection and final price before the procedure. Basic ASTM F-136 titanium jewelry is included with standard piercing services.</p></section>
    <section className="booking-band frame"><p>[ CONSULTATION INCLUDED WITH THE PROCEDURE ]</p><h2>Not sure what fits<br />your anatomy?</h2><Link href="/en/booking" className="button button-light">BOOK APPOINTMENT <ArrowIcon /></Link></section>
  </PageShell>;
}

function Care() {
  return <CarePage lang="en" />;
}

function Journal() {
  return <PageShell lang="en" slug="journal" eyebrow="05 / JOURNAL" title={<><span>FIELD</span><br />NOTES.</>} intro="Practical, myth-free information about materials, healing, anatomy and safe decisions."><JournalIndex lang="en" /></PageShell>;
}

function Contact() {
  return <ContactPage lang="en" />;
}

function Booking() {
  return <BookingPage lang="en" />;
}

function GiftCard() {
  return <PageShell lang="en" slug="gift-card" eyebrow="08 / GIFT CARD" title={<>A GIFT<br />THAT STAYS.</>} intro="Order a Black Lotus gift card in our e-shop, printed or digital.">
    <GiftCardOptions lang="en" />
  </PageShell>;
}

const pages: Record<string, () => React.ReactNode> = { studio: () => <StudioPage lang="en" />, cenik: Cenik, care: Care, journal: Journal, contact: Contact, booking: Booking, "gift-card": GiftCard, cookies: () => <CookiesPage lang="en" /> };

// Title and description of each page for Google and social previews.
const seo: Record<string, { title: string; description: string }> = {
  studio: {
    title: "Piercing Studio Prague – Team & Sterilisation | Black Lotus",
    description: "Piercing studio in Prague since 2015. Meet our piercers Alex and Maky, see how we sterilise every tool and what to expect during your visit.",
  },
  cenik: {
    title: "Piercing Prices Prague – Ear, Nose, Septum | Black Lotus",
    description: "Piercing prices in Prague: ear, helix, nostril, septum, belly button and dermal. Basic implant-grade titanium jewellery included with standard piercings.",
  },
  care: {
    title: "Piercing Aftercare & Healing Times | Black Lotus Prague",
    description: "How to care for a new piercing, how long ear, nose, septum or belly piercings take to heal and what is normal. Rules for minors and FAQ.",
  },
  journal: {
    title: "Piercing Journal – Healing, Jewellery, Care | Black Lotus",
    description: "Practical, myth-free articles about piercing: titanium vs. steel, what is normal during healing, changing your first jewellery and piercing for minors.",
  },
  contact: {
    title: "Contact – Piercing Studio in Prague | Black Lotus",
    description: "Petrohradská 388/22, Prague. 5 minutes on foot from the Nádraží Vršovice tram stop. Phone +420 777 547 240, email, Instagram and online booking.",
  },
  booking: {
    title: "Book a Piercing Online | Black Lotus Piercing Prague",
    description: "Book your piercing online. Choose Alex, Maky or whoever is free, and a time that suits you. A consultation is part of every piercing.",
  },
  cookies: {
    title: "Cookie policy | Black Lotus Piercing Prague",
    description: "Which cookies the Black Lotus Piercing website uses, what they are for and how to change your consent.",
  },
  "gift-card": {
    title: "Piercing Gift Card Prague | Black Lotus",
    description: "Give a piercing or jewellery. Black Lotus gift cards from CZK 1,000, printed or digital, valid for 3 months. Order online in our e-shop.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = seo[slug];
  if (!page) return {};
  return pageMetadata({ lang: "en", cs: `/${csPath(slug)}`, en: `/en/${slug}`, ...page });
}

export function generateStaticParams() { return [...Object.keys(pages), "piercing", "work"].map(slug => ({ slug })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; if (slug === "piercing") permanentRedirect("/en/cenik"); if (slug === "work") permanentRedirect("/en/studio"); const Component = pages[slug]; if (!Component) notFound(); return <Component />; }
