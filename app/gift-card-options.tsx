import ArrowIcon from "./arrow-icon";
import Link from "./native-link";

// Stránka Dárkový poukaz: dvě podoby přesně podle e-shopu lotusjewelry.cz.
// Tištěný: hodnota 1 000–2 000 Kč (po 200 Kč) se vybírá v e-shopu; vyzvednutí ve studiu zdarma, nebo Zásilkovna.
// Digitální: v e-shopu jen 1 400 Kč; jinou hodnotu připravíme na základě e-mailu.
// Až bude v e-shopu i digitální poukaz s výběrem hodnot, stačí upravit texty níže.

const SHOP = "https://lotusjewelry.cz/produkt/";
const EMAIL = "piercingprague@gmail.com";

const copy = {
  cs: {
    index: "01 / PODOBA POUKAZU", title: "Vyberte podobu.",
    stepsLabel: "02 / JAK TO FUNGUJE", stepsTitle: "Tři kroky.",
    steps: [
      ["Objednáte v e-shopu", "Vyberete tištěnou nebo digitální podobu a hodnotu."],
      ["Předáte dárek", "Tištěný poukaz vyzvednete ve studiu nebo vám přijde Zásilkovnou, digitální e-mailem."],
      ["Obdarovaný si rezervuje termín", "Online rezervace, poukaz uplatní při návštěvě ve studiu do 3 měsíců od zakoupení."],
    ],
    band: { label: "NEVÍTE, JAKOU HODNOTU ZVOLIT?", title: "Podívejte se na ceník.", text: "Hodnotu poukazu můžete zvolit podle konkrétního piercingu i šperku.", button: "SLUŽBY A CENY", href: "/cenik" },
    printed: {
      label: "01 / TIŠTĚNÝ", value: "1 000 – 2 000 Kč",
      text: "Hodnotu si vyberete v e-shopu: 1 000, 1 200, 1 400, 1 600, 1 800 nebo 2 000 Kč.",
      points: ["Platnost 3 měsíce od zakoupení", "Vyzvednutí ve studiu zdarma", "Nebo zaslání Zásilkovnou po uhrazení poštovného"],
      button: "OBJEDNAT TIŠTĚNÝ POUKAZ", href: `${SHOP}darkovy-poukaz-na-piercing-tisteny/`,
    },
    digital: {
      label: "02 / DIGITÁLNÍ", value: "1 400 Kč",
      text: "Poukaz vám přijde e-mailem hned po zaplacení.",
      points: ["Platnost 3 měsíce od zakoupení"],
      button: "OBJEDNAT DIGITÁLNÍ POUKAZ", href: `${SHOP}darkovy-poukaz-na-piercing-digitalni/`,
      other: "Jinou hodnotu vám rádi připravíme, napište nám na",
      subject: "Digitální dárkový poukaz – jiná hodnota",
    },
  },
  en: {
    index: "01 / GIFT CARD FORMAT", title: "Choose a format.",
    stepsLabel: "02 / HOW IT WORKS", stepsTitle: "Three steps.",
    steps: [
      ["Order in our e-shop", "Choose the printed or digital format and the value."],
      ["Give the gift", "Collect the printed card at the studio or get it via Zásilkovna; the digital one arrives by email."],
      ["They book an appointment", "Online booking; the gift card is redeemed at the studio within 3 months of purchase."],
    ],
    band: { label: "NOT SURE WHICH VALUE TO CHOOSE?", title: "Have a look at our prices.", text: "You can choose the value to match a specific piercing and jewelry.", button: "SERVICES & PRICES", href: "/en/cenik" },
    printed: {
      label: "01 / PRINTED", value: "1,000 – 2,000 CZK",
      text: "Choose the value in our e-shop: 1,000, 1,200, 1,400, 1,600, 1,800 or 2,000 CZK.",
      points: ["Valid for 3 months from purchase", "Free collection at the studio", "Or delivery via Zásilkovna for the cost of postage"],
      button: "ORDER A PRINTED GIFT CARD", href: `${SHOP}darkovy-poukaz-na-piercing-tisteny/`,
    },
    digital: {
      label: "02 / DIGITAL", value: "1,400 CZK",
      text: "The gift card arrives by email right after payment.",
      points: ["Valid for 3 months from purchase"],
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
    <>
      <section className="frame gv-options">
        <div className="st-head"><div><p className="st-label">{t.index}</p><h2 className="bk-h2">{t.title}</h2></div></div>
        <div className="voucher-options">
          {card(t.printed)}
          {card(t.digital, <p className="voucher-other">{t.digital.other} <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(t.digital.subject)}`}>{EMAIL}</a>.</p>)}
        </div>
      </section>
      <section className="st-section frame">
        <div className="st-head"><div><p className="st-label">{t.stepsLabel}</p><h2>{t.stepsTitle}</h2></div></div>
        <ol className="gv-steps">{t.steps.map(([title, text], i) => <li key={title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>
      <section className="booking-band frame st-cta">
        <p>{t.band.label}</p>
        <h2>{t.band.title}</h2>
        <p className="st-cta-text">{t.band.text}</p>
        <Link className="button button-light" href={t.band.href}>{t.band.button} <ArrowIcon /></Link>
      </section>
    </>
  );
}
