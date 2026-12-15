import Script from "next/script";
import ArrowIcon from "./arrow-icon";
import Link from "./native-link";
import ContactMap from "./contact-map";
import { PageShell, type Lang } from "./site";

const MAP_URL = "https://maps.app.goo.gl/gQLt5m7vFCdRuKzTA";
const BOOKING = "https://n571820.alteg.io/";

const copy = {
  cs: {
    eyebrow: "06 / KONTAKT", title: <>NAVŠTIVTE<br />BLACK LOTUS.</>,
    intro: "Termín si jednoduše rezervujete online. Vyberte si službu, piercera a čas, který vám vyhovuje. Pokud potřebujete poradit s výběrem piercingu nebo máte další otázky, rádi vám pomůžeme.",
    minors: { label: "PIERCING PRO NEZLETILÉ", href: "/pece#minors" },
    addressLabel: "01 / ADRESA", city: "Praha 10 — Vršovice", building: "Červený dům, 1. vchod", map: "OTEVŘÍT MAPU",
    contactLabel: "02 / KONTAKT", contactTitle: "Ozvěte se.", contactText: "Rádi poradíme s výběrem piercingu nebo šperku. Pro objednání prosím využijte online rezervaci.",
    bookingLabel: "04 / REZERVACE", bookingTitle: "Rezervujte si termín.", bookingText: "Vyberte službu, piercera a volný termín online. Potvrzení rezervace vám přijde e‑mailem.", bookingButton: "REZERVOVAT TERMÍN",
    giftLabel: "03 / DÁRKOVÝ POUKAZ", giftTitle: "Dárkový poukaz.", giftText: "Tištěný nebo digitální dárkový poukaz Black Lotus od 1 000 Kč.", giftButton: "OBJEDNAT DÁRKOVÝ POUKAZ", giftHref: "/darkovy-poukaz",
  },
  en: {
    eyebrow: "06 / CONTACT", title: <>VISIT<br />BLACK LOTUS.</>,
    intro: "Booking your appointment online is quick and easy. Choose the service, your piercer and a time that suits you. If you need help choosing a piercing or have any other questions, we are happy to help.",
    minors: { label: "PIERCING FOR MINORS", href: "/en/care#minors" },
    addressLabel: "01 / ADDRESS", city: "Prague 10 — Vršovice", building: "Red building, first entrance", map: "OPEN MAP",
    contactLabel: "02 / CONTACT", contactTitle: "Get in touch.", contactText: "We are happy to help you choose a piercing or jewelry. To book an appointment, please use online booking.",
    bookingLabel: "04 / BOOKING", bookingTitle: "Book your appointment.", bookingText: "Choose a service, piercer and available time online. Your booking confirmation will arrive by email.", bookingButton: "BOOK APPOINTMENT",
    giftLabel: "03 / GIFT VOUCHER", giftTitle: "Gift voucher.", giftText: "Black Lotus gift vouchers, available in print or digital format from CZK 1,000.", giftButton: "ORDER A GIFT VOUCHER", giftHref: "/en/gift-card",
  },
};

export default function ContactPage({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const cs = lang === "cs";
  const rows: [string, string, string, string, boolean?][] = [
    [cs ? "TELEFON" : "PHONE", "+420 777 547 240", "tel:+420777547240", cs ? "ZAVOLAT" : "CALL"],
    ["E-MAIL", "piercingprague@gmail.com", "mailto:piercingprague@gmail.com", cs ? "NAPSAT" : "WRITE"],
    ["INSTAGRAM", "@lotus.piercing", "https://www.instagram.com/lotus.piercing/", cs ? "OTEVŘÍT" : "OPEN", true],
  ];
  return <PageShell lang={lang} slug="contact" eyebrow={t.eyebrow} title={t.title} intro={t.intro} introLink={t.minors}>
    <section className="ct-address frame">
      <div className="ct-address-text">
        <p className="st-label">{t.addressLabel}</p>
        <h2>Petrohradská<br />388/22</h2>
        <p className="ct-city">{t.city}<br />{t.building}</p>
        <dl className="ct-transit">
          <div><dt>TRAM</dt><dd>Nádraží Vršovice · 5 min</dd></div>
          <div><dt>BUS</dt><dd>Ukrajinská · 1 min</dd></div>
        </dl>
        <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="button button-dark ct-map-button">{t.map} <ArrowIcon /></a>
      </div>
      <ContactMap lang={lang} mapUrl={MAP_URL} />
    </section>

    <section className="st-section frame">
      <div className="st-head">
        <div><p className="st-label">{t.contactLabel}</p><h2>{t.contactTitle}</h2></div>
        <p>{t.contactText}</p>
      </div>
      <div className="ct-rows">{rows.map(([label, value, href, action, external]) =>
        <a key={href} href={href} className="ct-row" {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          <span>{label}</span><strong>{value}</strong><b>{action} <ArrowIcon /></b>
        </a>)}
      </div>
    </section>

    <section className="ct-gift frame">
      <p className="st-label">{t.giftLabel}</p>
      <p className="ct-gift-text">{t.giftText}</p>
      <Link href={t.giftHref} className="button button-dark">{t.giftButton} <ArrowIcon /></Link>
    </section>

    <section className="booking-band frame st-cta">
      <p>{t.bookingLabel}</p>
      <h2>{t.bookingTitle}</h2>
      <p className="st-cta-text">{t.bookingText}</p>
      <a href={BOOKING} data-url={BOOKING} className="button button-light ms_booking">{t.bookingButton} <ArrowIcon /></a>
    </section>
    <Script src="https://w571820.alteg.io/widgetJS" strategy="afterInteractive" />
  </PageShell>;
}
