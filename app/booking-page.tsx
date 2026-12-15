import AltegioWidget from "./altegio-widget";
import ArrowIcon from "./arrow-icon";
import Link from "./native-link";
import { PageShell, type Lang } from "./site";

const bookings = {
  general: "https://n571820.alteg.io",
  alex: "https://n1487262.alteg.io",
  maky: "https://n1487261.alteg.io",
};

const copy = {
  cs: {
    eyebrow: "07 / REZERVACE", title: <>REZERVUJTE<br />SI TERMÍN.</>, intro: "Vyberte si službu, piercera a volný termín online.",
    label: "01 / ONLINE REZERVACE", heading: "U koho chcete termín?", headText: "Rezervační okno se otevře přímo na stránce. Potvrzení rezervace vám přijde e-mailem.",
    cards: [
      { key: "general", img: "/assets/studio-intro-reception.webp", alt: "Recepce studia Black Lotus", role: "NEJBLIŽŠÍ VOLNÝ TERMÍN", name: "Kdokoliv z nás", text: "Vyberte službu a čas — piercera přiřadíme podle volných termínů.", button: "VYBRAT TERMÍN", dark: true },
      { key: "alex", img: "/assets/studio-alex-portrait.webp", alt: "Alex, piercer Black Lotus", role: "ZAKLADATEL STUDIA · PIERCER", name: "Alex", text: "Už víte, že chcete k Alexovi? Rezervujte si termín přímo.", button: "REZERVOVAT U ALEXE" },
      { key: "maky", img: "/assets/studio-maky-portrait.webp", alt: "Maky, piercerka Black Lotus", role: "PIERCERKA", name: "Maky", text: "Už víte, že chcete k Maky? Rezervujte si termín přímo.", button: "REZERVOVAT U MAKY" },
    ],
    infoLabel: "02 / PŘED REZERVACÍ", infoTitle: "Dobré vědět.",
    info: [
      ["SLUŽBY A CENY", "Nejste si jistí vhodným typem piercingu? Prohlédněte si přehled služeb a ceny.", "SLUŽBY A CENY", "/cenik"],
      ["NEZLETILÍ", "U nezletilých se podmínky liší podle věku a typu piercingu.", "PODMÍNKY PRO NEZLETILÉ", "/pece#minors"],
      ["PÉČE", "Jak se o piercing starat a co je během hojení normální.", "PÉČE O PIERCING", "/pece"],
    ],
    askLabel: "03 / MÁTE OTÁZKY?", askTitle: "Napište nebo zavolejte.", askText: "Pokud potřebujete poradit před rezervací, napište nám nebo zavolejte. Pro běžné objednání prosím využijte online rezervaci.",
    write: "NAPSAT", call: "ZAVOLAT", phone: "TELEFON",
  },
  en: {
    eyebrow: "07 / BOOKING", title: "BOOK YOUR APPOINTMENT.", intro: "Your appointment. Your choice.",
    label: "01 / ONLINE BOOKING", heading: "Who would you like to see?", headText: "The booking window opens right on this page. Your booking confirmation will arrive by email.",
    cards: [
      { key: "general", img: "/assets/studio-intro-reception.webp", alt: "Black Lotus studio reception", role: "NEXT AVAILABLE TIME", name: "Any of us", text: "Choose a service and time — we will assign a piercer based on availability.", button: "BOOK APPOINTMENT", dark: true },
      { key: "alex", img: "/assets/studio-alex-portrait.webp", alt: "Alex, Black Lotus piercer", role: "STUDIO FOUNDER · PIERCER", name: "Alex", text: "Already know you want to see Alex? Book directly.", button: "BOOK WITH ALEX" },
      { key: "maky", img: "/assets/studio-maky-portrait.webp", alt: "Maky, Black Lotus piercer", role: "PIERCER", name: "Maky", text: "Already know you want to see Maky? Book directly.", button: "BOOK WITH MAKY" },
    ],
    infoLabel: "02 / BEFORE BOOKING", infoTitle: "Good to know.",
    info: [
      ["SERVICES & PRICES", "Not sure which piercing suits you? Browse our services and prices.", "SERVICES & PRICES", "/en/cenik"],
      ["MINORS", "Conditions for minors vary by age and piercing type.", "CONDITIONS FOR MINORS", "/en/care#minors"],
      ["AFTERCARE", "How to look after your piercing and what is normal during healing.", "PIERCING AFTERCARE", "/en/care"],
    ],
    askLabel: "03 / HAVE QUESTIONS?", askTitle: "Email or call us.", askText: "If you need advice before booking, email or call us. For a regular appointment, please use the online booking system.",
    write: "WRITE", call: "CALL", phone: "PHONE",
  },
};

export default function BookingPage({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return <PageShell lang={lang} slug="booking" eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
    <section className="frame bk-options">
      <div className="st-head">
        <div><p className="st-label">{t.label}</p><h2 className="bk-h2">{t.heading}</h2></div>
        <p>{t.headText}</p>
      </div>
      <div className="bk-cards">{t.cards.map(card => {
        const url = bookings[card.key as keyof typeof bookings];
        return <article key={card.key} className={`bk-card${card.dark ? " is-dark" : ""}`}>
          <img src={card.img} srcSet={`${card.img.replace(".webp", "-800.webp")} 800w, ${card.img} ${card.img.includes("reception") ? 2560 : 1333}w`} sizes="(max-width: 900px) 100vw, 33vw" alt={card.alt} loading="lazy" decoding="async" />
          <div>
            <span>{card.role}</span>
            <h3>{card.name}</h3>
            <p>{card.text}</p>
            <a href={url} data-url={url} className={`button ${card.dark ? "button-light" : "button-dark"} ms_booking`}>{card.button} <ArrowIcon /></a>
          </div>
        </article>;
      })}</div>
    </section>

    <section className="st-section frame">
      <div className="st-head"><div><p className="st-label">{t.infoLabel}</p><h2>{t.infoTitle}</h2></div></div>
      <div className="bk-info">{t.info.map(([label, text, link, href]) => <div key={href}>
        <span>{label}</span><p>{text}</p><Link href={href} className="text-link">{link} <ArrowIcon /></Link>
      </div>)}</div>
    </section>

    <section className="st-section frame bk-ask">
      <div className="st-head">
        <div><p className="st-label">{t.askLabel}</p><h2>{t.askTitle}</h2></div>
        <p>{t.askText}</p>
      </div>
      <div className="ct-rows">
        <a href="mailto:piercingprague@gmail.com" className="ct-row"><span>E-MAIL</span><strong>piercingprague@gmail.com</strong><b>{t.write} <ArrowIcon /></b></a>
        <a href="tel:+420777547240" className="ct-row"><span>{t.phone}</span><strong>+420 777 547 240</strong><b>{t.call} <ArrowIcon /></b></a>
      </div>
    </section>
    <AltegioWidget />
  </PageShell>;
}
