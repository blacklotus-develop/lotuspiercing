import ArrowIcon from "./arrow-icon";
import SterilisationExplorer from "./sterilisation-explorer";
import StudioTabs from "./studio-tabs";
import { Footer, Header, type Lang } from "./site";

const copy = {
  cs: {
    intro: "Piercing v Praze s důrazem na detail. Seznamte se s naším studiem, piercery a postupem sterilizace.",
    onPage: "NA STRÁNCE",
    nav: [["Náš příběh", "story"], ["Pierceři", "team"], ["Sterilizace", "sterilisation"], ["Průběh návštěvy", "visit"]],
    introAlt: "Recepce a vitríny se šperky v Black Lotus Piercing Studio",
    storyLabel: "01 / NÁŠ PŘÍBĚH",
    storyTitle: "Piercing si zaslouží vlastní prostor.",
    story: [
      "Piercing bývá v tetovacích studiích často jen doplňkovou službou. My jsme pro něj chtěli vytvořit vlastní prostor. Místo s osobitou estetikou, důrazem na čistotu a přístupem, který bere piercing jako samostatnou profesi.",
      "Samotný vpich trvá jen několik vteřin. My si ale na každého klienta vyhrazujeme celou hodinu. Chceme naslouchat, poradit, posoudit anatomii a dát prostor otázkám. Nespěcháme, neděláme kompromisy v bezpečnosti a pokud piercing není vhodný, otevřeně to řekneme.",
      "Žádné dva piercingy nejsou úplně stejné. Každému sluší něco jiného — a právě v hledání toho správného detailu vidíme krásu naší práce. Největší radost nám dělá úsměv v zrcadle a klienti, kteří se k nám vracejí.",
    ],
    stats: [["700+", "recenzí"], ["12 let", "praxe"], ["7000+", "provedených piercingů"]],
    teamLabel: "02 / NÁŠ TÝM",
    teamTitle: "Lidé za Black Lotus.",
    teamIntro: "Každý máme svůj styl a přístup. Spojuje nás preciznost, cit pro detail a radost z dobře odvedené práce.",
    alexRole: "Zakladatel studia · Piercer",
    alexText: "Pro Alexe je piercing spojením technické preciznosti a estetiky. Záleží mu na každém detailu — od správného umístění a výběru šperku až po výsledek, který přirozeně ladí s vaší anatomií.",
    makyRole: "Piercerka",
    makyText: "Maky si zakládá na pečlivosti, klidném přístupu a příjemné atmosféře. Každému klientovi věnuje pozornost a pomáhá najít piercing, který odpovídá jeho představám i anatomii.",
    alexAlt: "Alex — zakladatel studia a piercer Black Lotus",
    makyAlt: "Maky — piercerka Black Lotus",
    alexBook: "REZERVOVAT U ALEXE",
    makyBook: "REZERVOVAT U MAKY",
    sterilisationLabel: "03 / STERILIZACE NÁSTROJŮ",
    sterilisationTitle: "Bezpečnost má svůj postup.",
    sterilisationIntro: "Čistota a bezpečnost jsou základem naší práce. Každý opakovaně použitelný nástroj prochází důkladným čištěním a před samotným použitím také parní sterilizací.",
    visitLabel: "04 / PRŮBĚH NÁVŠTĚVY",
    visitTitle: "Jak probíhá návštěva?",
    visitIntro: "Na každého klienta si vyhrazujeme celou hodinu. Chceme, abyste měli dostatek času na otázky, výběr šperku i samotný zákrok. Bez spěchu a zbytečného stresu.",
    visitAlt: "Konzultace a příprava piercingu s klientkou",
    visitSteps: [
      ["Úvodní informace", "Na začátku vyplníte potřebné údaje a informovaný souhlas. Probereme důležité zdravotní informace, případné alergie a kontraindikace."],
      ["Konzultace a anatomie", "Vyslechneme vaše představy, posoudíme anatomii vybraného místa a společně najdeme vhodné řešení. Pokud piercing nedoporučujeme, vysvětlíme vám proč."],
      ["Výběr šperku", "Pomůžeme vám vybrat šperk z implantátového titanu ASTM F-136. Správnou velikost a tvar přizpůsobíme konkrétnímu piercingu i vaší anatomii."],
      ["Označení místa", "Pečlivě připravíme a označíme místo budoucího piercingu. Jeho polohu si zkontrolujete v zrcadle a společně ji odsouhlasíme."],
      ["Samotný piercing", "Piercing provádíme pomocí sterilní jednorázové jehly, nikoliv pistole. Dbáme na přesnost, hygienu a co nejšetrnější provedení zákroku."],
      ["Následná péče", "Vysvětlíme vám, jak o nový piercing pečovat, co očekávat během hojení a kdy přijít na kontrolu. Pokud budete mít později otázky, můžete se na nás obrátit."],
    ],
    ctaLabel: "REZERVACE",
    ctaTitle: "Těšíme se na vás.",
    ctaText: "Přijďte s vlastní představou, nebo ji společně najdeme.",
    ctaButton: "REZERVOVAT TERMÍN",
  },
  en: {
    intro: "Piercing in Prague with an eye for detail. Meet our studio, our piercers and our sterilisation process.",
    onPage: "ON THIS PAGE",
    nav: [["Our story", "story"], ["Piercers", "team"], ["Sterilisation", "sterilisation"], ["Your visit", "visit"]],
    introAlt: "Reception and jewellery displays at Black Lotus Piercing Studio",
    storyLabel: "01 / OUR STORY",
    storyTitle: "Piercing deserves a space of its own.",
    story: [
      "Piercing is often only an additional service in tattoo studios. We decided to take our own path. To create a place where piercing comes first — with its own aesthetic, a focus on cleanliness and a professional approach.",
      "We believe that a good piercing begins long before the needle. That is why we reserve a full hour for every client, even though the procedure itself takes only a few seconds. We want time to listen, advise and find a solution that respects individual anatomy. We do not rush and we do not compromise on safety.",
      "Every person is different and no two piercings are exactly alike. This is where we see the beauty of our work — helping people find something that highlights their individuality. And when we see their smile in the mirror or they return to us years later, it reminds us why we love this work.",
    ],
    stats: [["700+", "reviews"], ["12 years", "of experience"], ["7000+", "piercings performed"]],
    teamLabel: "02 / OUR TEAM",
    teamTitle: "People behind Black Lotus.",
    teamIntro: "We each have our own style and approach. What connects us is precision, an eye for detail and the satisfaction of work done well.",
    alexRole: "Studio founder · Piercer",
    alexText: "For Alex, piercing brings technical precision and aesthetics together. Every detail matters to him — from correct placement and jewelry selection to a result that naturally suits your anatomy.",
    makyRole: "Piercer",
    makyText: "Maky values precision, a calm approach and a comfortable atmosphere. She gives every client her full attention and helps them find a piercing that suits both their idea and their anatomy.",
    alexAlt: "Alex — Black Lotus studio founder and piercer",
    makyAlt: "Maky — piercer at Black Lotus",
    alexBook: "BOOK WITH ALEX",
    makyBook: "BOOK WITH MAKY",
    sterilisationLabel: "03 / INSTRUMENT STERILISATION",
    sterilisationTitle: "Safety follows a process.",
    sterilisationIntro: "Cleanliness and safety are the foundation of our work. Every reusable instrument is thoroughly cleaned and steam sterilised immediately before use.",
    visitLabel: "04 / YOUR VISIT",
    visitTitle: "What happens during your visit?",
    visitIntro: "We reserve a full hour for every client. We want you to have enough time for questions, jewelry selection and the procedure itself. Without rushing or unnecessary stress.",
    visitAlt: "Consultation and preparation for a piercing with a client",
    visitSteps: [
      ["Initial information", "At the beginning, you complete the necessary details and informed consent. We discuss important health information, possible allergies and contraindications."],
      ["Consultation and anatomy", "We listen to your ideas, assess the anatomy of the chosen area and find a suitable solution together. If we do not recommend a piercing, we explain why."],
      ["Jewelry selection", "We help you choose ASTM F-136 implant-grade titanium jewelry. The correct size and shape are selected for the specific piercing and your anatomy."],
      ["Placement marking", "We carefully prepare and mark the future piercing site. You check its position in the mirror and we confirm it together."],
      ["The piercing", "We pierce with a sterile single-use needle, never a piercing gun. We focus on precision, hygiene and the gentlest possible procedure."],
      ["Aftercare", "We explain how to care for your new piercing, what to expect during healing and when to return for a check-up. If questions come up later, you can always contact us."],
    ],
    ctaLabel: "BOOKING",
    ctaTitle: "We look forward to seeing you.",
    ctaText: "Come with an idea of your own, or we will find it together.",
    ctaButton: "BOOK APPOINTMENT",
  },
} satisfies Record<Lang, Record<string, string | string[][] | string[]>>;

// Rozvržení podle schématu (stejná pravidla jako Ceník):
// hlavička stránky → lepicí záložky sekcí → foto recepce 2:1 → příběh → čísla → tým → sterilizace → návštěva → tmavý pás s rezervací.
export default function StudioPage({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const s = (key: keyof typeof t) => t[key] as string;
  const head = (label: string, title: string, intro: string) => (
    <div className="st-head"><div><p className="st-label">{label}</p><h2>{title}</h2></div><p>{intro}</p></div>
  );
  const piercer = (name: string, img: string, alt: string, role: string, text: string, book: string, href: string) => (
    <article className="st-piercer">
      <img src={img} srcSet={`${img.replace(".webp", "-800.webp")} 800w, ${img} 1333w`} sizes="(max-width: 600px) 75vw, (max-width: 900px) 100vw, 50vw" alt={alt} loading="lazy" />
      <span>{role}</span>
      <h3>{name}</h3>
      <p>{text}</p>
      <a className="button button-outline" href={href}>{book} <ArrowIcon /></a>
    </article>
  );
  return (
    <main className="page page-studio studio-v4">
      <Header lang={lang} slug="studio" />

      <section className="page-hero frame">
        <p className="eyebrow">01 / STUDIO</p>
        <h1>STUDIO</h1>
        <p className="page-intro">{s("intro")}</p>
      </section>

      <StudioTabs label={s("onPage")} items={t.nav as string[][]} />

      <div className="st-photo frame"><img src="/assets/studio-intro-reception.webp" srcSet="/assets/studio-intro-reception-800.webp 800w, /assets/studio-intro-reception-1280.webp 1280w, /assets/studio-intro-reception.webp 2560w" sizes="100vw" fetchPriority="high" alt={s("introAlt")} /></div>

      <section id="story" className="st-section st-story frame">
        <div><p className="st-label">{s("storyLabel")}</p><h2>{s("storyTitle")}</h2></div>
        <div className="st-story-text">{(t.story as string[]).map(p => <p key={p.slice(0, 20)}>{p}</p>)}</div>
      </section>

      <section className="st-stats frame" aria-label={lang === "cs" ? "Black Lotus v číslech" : "Black Lotus in numbers"}>
        {(t.stats as string[][]).map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
      </section>

      <section id="team" className="st-section st-team frame">
        {head(s("teamLabel"), s("teamTitle"), s("teamIntro"))}
        <div className="st-team-grid">
          {piercer("Alex", "/assets/studio-alex-portrait.webp", s("alexAlt"), s("alexRole"), s("alexText"), s("alexBook"), "https://n1487262.alteg.io/")}
          {piercer("Maky", "/assets/studio-maky-portrait.webp", s("makyAlt"), s("makyRole"), s("makyText"), s("makyBook"), "https://n1487261.alteg.io/")}
        </div>
      </section>

      <section id="sterilisation" className="st-section st-steril">
        <div className="frame">
          {head(s("sterilisationLabel"), s("sterilisationTitle"), s("sterilisationIntro"))}
          <SterilisationExplorer lang={lang} />
        </div>
      </section>

      <section id="visit" className="st-section st-visit frame">
        {head(s("visitLabel"), s("visitTitle"), s("visitIntro"))}
        <div className="st-visit-grid">
          <img src="/assets/studio-visit-process.webp" alt={s("visitAlt")} loading="lazy" />
          <ol>{(t.visitSteps as string[][]).map(([title, text], index) => <li key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
        </div>
      </section>

      <section className="booking-band frame st-cta">
        <p>{s("ctaLabel")}</p>
        <h2>{s("ctaTitle")}</h2>
        <p className="st-cta-text">{s("ctaText")}</p>
        <a className="button button-light" href="https://n571820.alteg.io/">{s("ctaButton")} <ArrowIcon /></a>
      </section>

      <Footer lang={lang} />
    </main>
  );
}
