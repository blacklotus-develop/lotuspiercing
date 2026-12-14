import ArrowIcon from "./arrow-icon";
import { SectionIndex } from "./site";

// Stránka Dárkový poukaz: dvě podoby přesně podle e-shopu lotusjewelry.cz.
// Tištěný: hodnota 1 000–2 000 Kč (po 200 Kč) se vybírá v e-shopu; vyzvednutí ve studiu zdarma, nebo Zásilkovna.
// Digitální: v e-shopu jen 1 400 Kč; jinou hodnotu připravíme na základě e-mailu.
// Až bude v e-shopu i digitální poukaz s výběrem hodnot, stačí upravit texty níže.

const SHOP = "https://lotusjewelry.cz/produkt/";
const EMAIL = "piercingprague@gmail.com";

const copy = {
  cs: {
    index: "PODOBA POUKAZU", title: <>Vyberte<br />podobu.</>,
    printed: {
      label: "01 / TIŠTĚNÝ", value: "1 000 – 2 000 Kč",
      text: "Hodnotu si vyberete v e-shopu: 1 000, 1 200, 1 400, 1 600, 1 800 nebo 2 000 Kč.",
      points: ["Vyzvednutí ve studiu zdarma", "Nebo zaslání Zásilkovnou po uhrazení poštovného"],
      button: "OBJEDNAT TIŠTĚNÝ POUKAZ", href: `${SHOP}darkovy-poukaz-na-piercing-tisteny/`,
    },
    digital: {
      label: "02 / DIGITÁLNÍ", value: "1 400 Kč",
      text: "Poukaz vám přijde e-mailem hned po zaplacení.",
      points: [] as string[],
      button: "OBJEDNAT DIGITÁLNÍ POUKAZ", href: `${SHOP}darkovy-poukaz-na-piercing-digitalni/`,
      other: "Jinou hodnotu vám rádi připravíme, napište nám na",
      subject: "Digitální dárkový poukaz – jiná hodnota",
    },
  },
  en: {
    index: "GIFT CARD FORMAT", title: <>Choose<br />a format.</>,
    printed: {
      label: "01 / PRINTED", value: "1,000 – 2,000 CZK",
      text: "Choose the value in our e-shop: 1,000, 1,200, 1,400, 1,600, 1,800 or 2,000 CZK.",
      points: ["Free collection at the studio", "Or delivery via Zásilkovna for the cost of postage"],
      button: "ORDER A PRINTED GIFT CARD", href: `${SHOP}darkovy-poukaz-na-piercing-tisteny/`,
    },
    digital: {
      label: "02 / DIGITAL", value: "1,400 CZK",
      text: "The gift card arrives by email right after payment.",
      points: [] as string[],
      button: "ORDER A DIGITAL GIFT CARD", href: `${SHOP}darkovy-poukaz-na-piercing-digitalni/`,
      other: "We are happy to prepare a different value, just email us at",
      subject: "Digital gift card – different value",
    },
  },
};

export default function GiftCardOptions({ lang }: { lang: "cs" | "en" }) {
  const t = copy[lang];
  const card = (c: typeof t.printed, extra?: React.ReactNode) => (
    <article className="voucher-option">
      <span>{c.label}</span>
      <strong>{c.value}</strong>
      <p>{c.text}</p>
      {c.points.length > 0 && <ul>{c.points.map(p => <li key={p}>{p}</li>)}</ul>}
      {extra}
      <a className="button button-dark" href={c.href} target="_blank" rel="noopener">{c.button} <ArrowIcon /></a>
    </article>
  );
  return (
    <section className="action-page frame">
      <div className="action-intro"><SectionIndex index="01" label={t.index} /><h2>{t.title}</h2></div>
      <div className="voucher-options">
        {card(t.printed)}
        {card(t.digital, <p className="voucher-other">{t.digital.other} <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(t.digital.subject)}`}>{EMAIL}</a>.</p>)}
      </div>
    </section>
  );
}
