// Obsah hlavního menu (desktop i mobil) v obou jazycích.
// Odkazy vedou přímo do sekcí existujících stránek (/cenik#ucho, /care#minors …).

export type MenuLang = "cs" | "en";
export type MenuLink = { label: string; href: string; note?: string };
export type MenuZone = MenuLink & { img: string; examples: string };
export type MenuArticle = MenuLink & { tag: string; img: string };

export type MenuContent = {
  prices: { label: string; href: string; zonesTitle: string; zones: MenuZone[]; beforeTitle: string; before: MenuLink[]; all: string; showPrices: string; gift: MenuLink };
  studio: { label: string; href: string; title: string; links: MenuLink[]; workTitle: string };
  care: { label: string; href: string; title: string; links: MenuLink[]; articlesTitle: string; articles: MenuArticle[]; allArticles: MenuLink };
  contact: MenuLink;
  instagram: { handle: string; href: string; note: string; avatar: "studio" | string }[];
  book: string; bookLong: string; open: (label: string) => string; overview: (label: string) => string;
};

const IG_STUDIO = "https://www.instagram.com/lotus.piercing/";
const IG_MAKY = "https://www.instagram.com/maky.piercing/";

export const menu: Record<MenuLang, MenuContent> = {
  cs: {
    prices: {
      label: "CENÍK", href: "/cenik", zonesTitle: "PODLE MÍSTA",
      zones: [
        { label: "Ucho", href: "/cenik#ucho", img: "/assets/menu/zone-ucho.webp", examples: "Lalůček · Helix · Conch · Tragus" },
        { label: "Obličej", href: "/cenik#oblicej", img: "/assets/menu/zone-oblicej.webp", examples: "Nostril · Septum · Labret" },
        { label: "Tělo", href: "/cenik#telo", img: "/assets/menu/zone-telo.webp", examples: "Pupík · Další tělové piercingy" },
        { label: "Intimní", href: "/cenik#telo", img: "/assets/menu/zone-intimni.webp", examples: "Individuální konzultace · 18+" },
        { label: "Microdermál", href: "/cenik#mikrodermal", img: "/assets/menu/zone-mikrodermal.webp", examples: "Individuální umístění · Konzultace" },
      ],
      beforeTitle: "PŘED PIERCINGEM",
      before: [
        { label: "Konzultace", href: "/care#consultation", note: "Nevíte, jaký piercing zvolit? Poradíme." },
        { label: "Piercing pro nezletilé", href: "/care#minors", note: "Od 6 let lalůčky, od 13 let další typy." },
        { label: "Šperky a materiály", href: "/journal/titan-vs-chirurgicka-ocel", note: "Implantátový titan ASTM F-136." },
      ],
      all: "CELÝ CENÍK", showPrices: "ZOBRAZIT CENY",
      gift: { label: "Dárkový poukaz", href: "/gift-card", note: "Od 1 000 Kč · tištěný i digitální" },
    },
    studio: {
      label: "STUDIO", href: "/studio", title: "STUDIO",
      links: [
        { label: "Náš příběh", href: "/studio#story", note: "Hodnoty a přístup Black Lotus." },
        { label: "Pierceři", href: "/studio#team", note: "Alex a Maky." },
        { label: "Sterilizace", href: "/studio#sterilisation", note: "Jak připravujeme nástroje." },
        { label: "Průběh návštěvy", href: "/studio#visit", note: "Od konzultace po aplikaci." },
      ],
      workTitle: "NAŠE PRÁCE · INSTAGRAM",
    },
    care: {
      label: "PÉČE", href: "/care", title: "PÉČE A HOJENÍ",
      links: [
        { label: "Péče o nový piercing", href: "/care#aftercare", note: "Pět zásad správné péče." },
        { label: "Doba hojení", href: "/care#healing-time", note: "Jak dlouho se hojí jednotlivé typy." },
        { label: "Průběh hojení", href: "/care#healing", note: "Co je normální a kdy přijít." },
        { label: "Časté otázky", href: "/care#faq", note: "Odpovědi na nejčastější dotazy." },
      ],
      articlesTitle: "ČLÁNKY",
      articles: [
        { label: "Co je normální během hojení?", href: "/journal/co-je-normalni-pri-hojeni", tag: "HOJENÍ / 06 MIN", img: "/assets/journal-cover-co-je-normalni-pri-hojeni-480.webp" },
        { label: "Kdy je správný čas vyměnit první šperk?", href: "/journal/vymena-prvniho-sperku", tag: "PÉČE / 06 MIN", img: "/assets/journal-cover-vymena-prvniho-sperku-480.webp" },
      ],
      allArticles: { label: "VŠECHNY ČLÁNKY", href: "/journal" },
    },
    contact: { label: "KONTAKT", href: "/contact" },
    instagram: [
      { handle: "@lotus.piercing", href: IG_STUDIO, note: "Práce studia", avatar: "studio" },
      { handle: "@maky.piercing", href: IG_MAKY, note: "Práce Maky", avatar: "/assets/menu/maky.webp" },
    ],
    book: "REZERVOVAT", bookLong: "REZERVOVAT TERMÍN",
    open: label => `Otevřít podnabídku ${label}`, overview: label => `STRÁNKA ${label}`,
  },
  en: {
    prices: {
      label: "PRICES", href: "/en/cenik", zonesTitle: "BY PLACEMENT",
      zones: [
        { label: "Ear", href: "/en/cenik#ear", img: "/assets/menu/zone-ucho.webp", examples: "Lobe · Helix · Conch · Tragus" },
        { label: "Face", href: "/en/cenik#face", img: "/assets/menu/zone-oblicej.webp", examples: "Nostril · Septum · Labret" },
        { label: "Body", href: "/en/cenik#body", img: "/assets/menu/zone-telo.webp", examples: "Navel · Other body piercings" },
        { label: "Intimate", href: "/en/cenik#body", img: "/assets/menu/zone-intimni.webp", examples: "Individual consultation · 18+" },
        { label: "Microdermal", href: "/en/cenik#microdermal", img: "/assets/menu/zone-mikrodermal.webp", examples: "Individual placement · Consultation" },
      ],
      beforeTitle: "BEFORE YOUR PIERCING",
      before: [
        { label: "Consultation", href: "/en/care#consultation", note: "Not sure which piercing to choose? We will advise." },
        { label: "Piercing for minors", href: "/en/care#minors", note: "Lobes from 6, other types from 13." },
        { label: "Jewelry & materials", href: "/en/journal/titanium-vs-surgical-steel", note: "ASTM F-136 implant-grade titanium." },
      ],
      all: "FULL PRICE LIST", showPrices: "SEE PRICES",
      gift: { label: "Gift voucher", href: "/en/gift-card", note: "From CZK 1,000 · print or digital" },
    },
    studio: {
      label: "STUDIO", href: "/en/studio", title: "STUDIO",
      links: [
        { label: "Our story", href: "/en/studio#story", note: "The values and approach of Black Lotus." },
        { label: "Piercers", href: "/en/studio#team", note: "Alex and Maky." },
        { label: "Sterilisation", href: "/en/studio#sterilisation", note: "How we prepare our instruments." },
        { label: "Your visit", href: "/en/studio#visit", note: "From consultation to piercing." },
      ],
      workTitle: "OUR WORK · INSTAGRAM",
    },
    care: {
      label: "CARE", href: "/en/care", title: "CARE & HEALING",
      links: [
        { label: "New piercing aftercare", href: "/en/care#aftercare", note: "Five principles of good aftercare." },
        { label: "Healing time", href: "/en/care#healing-time", note: "How long each type takes to heal." },
        { label: "Healing process", href: "/en/care#healing", note: "What is normal and when to come in." },
        { label: "FAQ", href: "/en/care#faq", note: "Answers to the most common questions." },
      ],
      articlesTitle: "JOURNAL",
      articles: [
        { label: "What is normal during healing?", href: "/en/journal/normal-during-healing", tag: "HEALING / 06 MIN", img: "/assets/journal-cover-co-je-normalni-pri-hojeni-480.webp" },
        { label: "When is the right time to change the initial jewelry?", href: "/en/journal/changing-initial-jewelry", tag: "CARE / 06 MIN", img: "/assets/journal-cover-vymena-prvniho-sperku-480.webp" },
      ],
      allArticles: { label: "ALL ARTICLES", href: "/en/journal" },
    },
    contact: { label: "CONTACT", href: "/en/contact" },
    instagram: [
      { handle: "@lotus.piercing", href: IG_STUDIO, note: "Studio work", avatar: "studio" },
      { handle: "@maky.piercing", href: IG_MAKY, note: "Maky's work", avatar: "/assets/menu/maky.webp" },
    ],
    book: "BOOK", bookLong: "BOOK APPOINTMENT",
    open: label => `Open ${label} submenu`, overview: label => `${label} PAGE`,
  },
};
