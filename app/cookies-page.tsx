import { CookieSettingsButton } from "./cookie-banner";
import Link from "./native-link";
import { PageShell, type Lang } from "./site";

// Zásady cookies. Při změně (nová služba, např. Google Analytics) upravte text i datum
// a v consent.ts zvyšte VERSION, aby se návštěvníci zeptali znovu.
const copy = {
  cs: {
    eyebrow: "ZÁSADY COOKIES", title: <>ZÁSADY<br />COOKIES.</>,
    intro: "Jaké soubory cookies tento web používá, k čemu slouží a jak můžete svůj souhlas kdykoli změnit.",
    updated: "Aktualizováno 15. 12. 2026",
    sections: [
      ["Co jsou cookies", "Cookies jsou malé soubory, které si webová stránka ukládá ve vašem prohlížeči. Podobně funguje i úložiště prohlížeče (local storage), které používáme pro uložení vaší volby. Některé jsou nutné pro fungování webu, jiné používáme jen s vaším souhlasem."],
      ["Nezbytné", "Uložení vaší volby ohledně cookies (položka „bl-consent“ v úložišti prohlížeče). Zůstává, dokud ji nesmažete. Tyto údaje neopouštějí váš prohlížeč a nelze je vypnout, protože bez nich bychom se vás na souhlas ptali při každé návštěvě."],
      ["Mapy a externí obsah", "Na stránce Kontakt zobrazujeme mapu Google. Mapa se načte až po vašem souhlasu. Poté může společnost Google ukládat vlastní cookies podle svých zásad ochrany soukromí: https://policies.google.com/privacy. Bez souhlasu místo mapy uvidíte adresu a odkaz do Google Maps."],
      ["Analytika", "Měření návštěvnosti (Google Analytics) zatím nepoužíváme. Pokud ho v budoucnu zapneme, poběží jen u návštěvníků, kteří s analytikou souhlasí, a tyto zásady doplníme."],
      ["Rezervace a e-shop", "Rezervační okno (Altegio) a náš e-shop lotusjewelry.cz jsou samostatné služby se svými vlastními pravidly pro cookies. Načtou se, až je otevřete."],
      ["Jak změnit souhlas", "Svou volbu můžete kdykoli změnit tlačítkem níže nebo odkazem „Nastavení cookies“ v patičce každé stránky. Cookies můžete také smazat v nastavení svého prohlížeče."],
      ["Kontakt", "S dotazy ohledně cookies nám napište na piercingprague@gmail.com."],
    ],
    button: "NASTAVENÍ COOKIES",
  },
  en: {
    eyebrow: "COOKIE POLICY", title: <>COOKIE<br />POLICY.</>,
    intro: "Which cookies this website uses, what they are for and how you can change your consent at any time.",
    updated: "Updated 15 December 2026",
    sections: [
      ["What cookies are", "Cookies are small files a website stores in your browser. Browser storage (local storage), which we use to remember your choice, works in a similar way. Some are needed for the website to work, others we use only with your consent."],
      ["Essential", "Remembering your cookie choice (the “bl-consent” item in browser storage). It stays until you delete it. This information never leaves your browser and cannot be switched off, otherwise we would have to ask for consent on every visit."],
      ["Maps and external content", "The Contact page shows a Google map. The map loads only after you give consent. Google may then store its own cookies according to its privacy policy: https://policies.google.com/privacy. Without consent you will see the address and a link to Google Maps instead."],
      ["Analytics", "We do not use visitor statistics (Google Analytics) yet. If we add them in the future, they will run only for visitors who consent to analytics, and we will update this policy."],
      ["Booking and e-shop", "The booking window (Altegio) and our e-shop lotusjewelry.cz are separate services with their own cookie rules. They load only when you open them."],
      ["How to change your consent", "You can change your choice at any time with the button below or the “Cookie settings” link in the footer of every page. You can also delete cookies in your browser settings."],
      ["Contact", "For questions about cookies, email us at piercingprague@gmail.com."],
    ],
    button: "COOKIE SETTINGS",
  },
};

function withLinks(text: string) {
  const parts = text.split(/(https:\/\/\S+?)(?=[.,]?(?:\s|$))/);
  return parts.map((part, i) => part.startsWith("https://") ? <Link key={i} href={part}>{part.replace("https://", "")}</Link> : part);
}

export default function CookiesPage({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return <PageShell lang={lang} slug="cookies" eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
    <section className="legal frame">
      <div className="legal-body">
        <p className="st-label">{t.updated}</p>
        {t.sections.map(([title, text], i) => <section key={title}>
          <span>{String(i + 1).padStart(2, "0")}</span>
          <h2>{title}</h2>
          <p>{withLinks(text)}</p>
        </section>)}
        <CookieSettingsButton label={t.button} className="button button-dark" />
      </div>
    </section>
  </PageShell>;
}
