"use client";

import { useState } from "react";
import Script from "next/script";
import ArrowIcon from "./arrow-icon";
import { Footer, Header, type Lang } from "./site";
import StudioTabs from "./studio-tabs";

const copy = {
  cs: {
    eyebrow: "PÉČE / BLACK LOTUS", title: "PÉČE O PIERCING", intro: "Krátký průvodce péčí, hojením a vším, co je dobré vědět před piercingem i po něm.", onPage: "NA STRÁNCE",
    nav: ["Péče o nový piercing", "Doba hojení", "Průběh hojení", "Piercing nezletilých", "Časté otázky"],
    careLabel: "01 / PÉČE O NOVÝ PIERCING", careTitle: "Pět zásad správné péče.", careIntro: "Správná péče nemusí být složitá. Nejdůležitější je čistota, trpělivost a co nejméně zbytečných zásahů. Hojení potřebuje především čas a klid.", cleaningTitle: "Jak piercing správně čistit?", principlesTitle: "Pět zásad správné péče",
    steps: [
      ["Umyjte si ruce", "Před každým ošetřením piercingu si důkladně umyjte ruce."],
      ["Jemně očistěte", "Použijte sterilní fyziologický roztok s obsahem 0,9 % NaCl, bez dalších přísad. Šperkem během čištění neotáčejte."],
      ["Opatrně osušte", "Piercing jemně osušte čistou jednorázovou gázou. Nepoužívejte látkové ručníky, které se mohou zachytit o šperk."],
    ],
    principles: [
      ["Nechte šperk v klidu.", "Se šperkem neotáčejte, neposouvejte ho ani si s ním nehrajte. Každý zbytečný pohyb může dráždit hojící se tkáň. Šperk během hojení sami nevyndávejte a dotýkejte se ho pouze tehdy, když je to nezbytné — vždy s čistýma rukama."],
      ["Udržujte piercing čistý.", "Před ošetřením si vždy umyjte ruce. K jemnému čištění používejte sterilní fyziologický roztok s obsahem 0,9 % NaCl, bez dalších přísad. Piercing zbytečně nedrhněte ani nepřehánějte frekvenci čištění."],
      ["Chraňte piercing před podrážděním.", "Vyhněte se tlaku, tření, zachycení šperku a spaní přímo na čerstvém piercingu. Dávejte pozor na oblečení, sluchátka, vlasy i kosmetiku. Během hojení se vyhýbejte ponořování piercingu do bazénů, vířivek a přírodních vod."],
      ["Dopřejte tělu čas.", "Piercing se hojí postupně a každý organismus reaguje jinak. Dostatek spánku, vyvážená strava a celková péče o zdraví vytvářejí dobré podmínky pro hojení. Samotný piercing může vypadat zahojený dříve, než se tkáň uvnitř skutečně zotaví."],
      ["Neexperimentujte s péčí.", "Nepoužívejte alkohol, peroxid vodíku, agresivní dezinfekci, masti ani domácí přípravky bez odborného doporučení. Pokud si nejste jistí průběhem hojení, obraťte se na svého piercera. Při podezření na infekci vyhledejte lékaře."],
    ],
    durationLabel: "02 / DOBA HOJENÍ", durationTitle: "Každý piercing potřebuje svůj čas.", durationIntro: ["Hojení je individuální proces. Záleží na umístění piercingu, anatomii, celkovém zdravotním stavu i následné péči.", "Uvedené doby jsou orientační. Piercing se může na povrchu jevit jako zahojený, přestože tkáň uvnitř ještě není zcela zregenerovaná."],
    durations: [["UCHO", [["Ušní lalůček", "6–8 týdnů a déle"], ["Helix / Flat", "6–9 měsíců a déle"], ["Conch / Daith / Rook", "6–9 měsíců a déle"], ["Tragus", "6–9 měsíců a déle"]]], ["OBLIČEJ", [["Nostril", "3–4 měsíce a déle"], ["Septum", "6–8 týdnů a déle"], ["Ret / Labret", "2–3 měsíce a déle"]]], ["TĚLO", [["Pupík", "6–9 měsíců a déle"], ["Jazyk", "6–8 týdnů a déle"], ["Surface piercing", "6–9 měsíců a déle"]]]] as [string, string[][]][],
    noteTitle: "Důležité vědět", durationNote: ["Doba hojení není totéž co termín první výměny šperku. Některé piercingy vyžadují zkrácení původního šperku ještě během hojení.", "Výměnu a vhodnou velikost vždy doporučujeme konzultovat s piercerem."],
    progressLabel: "03 / PRŮBĚH HOJENÍ", progressTitle: "Hojení není lineární.", progressIntro: "Každé tělo se hojí jinak. Někdy se piercing několik dní zdá být zcela klidný a poté se znovu objeví citlivost nebo mírné podráždění. Důležité je sledovat celkový průběh a vědět, kdy je reakce běžná a kdy už vyžaduje pozornost.", normalTitle: "Co je během hojení běžné?", normal: [["Citlivost a mírný otok.", "Zejména v prvních dnech po aplikaci."], ["Lehké krvácení nebo modřina.", "Mohou se objevit krátce po zákroku."], ["Svědění a drobné krusty.", "Bělavý až nažloutlý sekret může po zaschnutí vytvářet krusty kolem šperku."], ["Kolísání citlivosti.", "Hojící se tkáň může reagovat na tlak, spaní nebo nechtěné zachycení šperku."]],
    piercerTitle: "Kdy je vhodné kontaktovat piercera?", piercerText: ["Pokud se piercing opakovaně podráždí, vytváří se kolem něj drobný výrůstek, šperk tlačí nebo se mění jeho poloha, doporučujeme osobní kontrolu.", "Příčinou může být nevhodná velikost šperku, mechanické podráždění nebo nesprávná péče. Včasná konzultace může pomoci odhalit příčinu problému."], doctorTitle: "Kdy vyhledat lékaře?", doctorIntro: "Zpozorněte zejména při těchto příznacích:", doctorSigns: ["Výrazně se zhoršující bolest nebo otok.", "Silné nebo šířící se zarudnutí a horkost v okolí piercingu.", "Hustý hnisavý výtok.", "Horečka, zimnice nebo celková nevolnost."], doctorText: "Tyto příznaky mohou signalizovat infekci. V takovém případě neodkládejte lékařské vyšetření a šperk sami nevyndávejte, pokud vám to lékař nedoporučí.", progressNote: "Piercing může vypadat zahojený mnohem dříve, než se tkáň uvnitř skutečně zahojí. Absence bolesti proto ještě neznamená, že je vhodný čas na výměnu šperku.",
    minorsLabel: "04 / NEZLETILÍ", minorsTitle: "Piercing pro nezletilé.", minorsIntro: "Ke každému mladému klientovi přistupujeme individuálně. Důležitý je pro nás nejen věk, ale také anatomie, bezpečnost a především připravenost dítěte.", ages: [["6+", "Od 6 let — piercing ušních lalůčků", "Piercing ušních lalůčků provádíme od šesti let. Přesto rodičům doporučujeme s prvním piercingem nespěchat. Dítě by si ho mělo přát samo, rozumět tomu, co ho čeká, a být připravené spolupracovat při následné péči.", "Každé dítě dospívá jinak. Věříme, že je lepší počkat déle než podstoupit zákrok příliš brzy."], ["13+", "Od 13 let — ostatní piercingy", "Od třinácti let provádíme také další typy piercingů včetně piercingů ušní chrupavky. Intimní piercingy nezletilým neaplikujeme.", "Vhodnost konkrétního piercingu vždy posuzujeme individuálně s ohledem na anatomii, zdravotní stav a připravenost klienta."]], consentTitle: "Souhlas zákonného zástupce", consent: ["U všech klientů mladších 18 let vyžadujeme osobní přítomnost zákonného zástupce a vyplněný formulář souhlasu.", "Formulář obsahuje souhlas zákonného zástupce s provedením piercingu, údaje o nezletilém klientovi a potvrzení, že byl klient seznámen s průběhem zákroku a následnou péčí.", "Formulář si můžete stáhnout, vytisknout a připravit před návštěvou studia."], download: "STÁHNOUT FORMULÁŘ (PDF)", moreMinors: "VÍCE O PIERCINGU U NEZLETILÝCH",
    faqLabel: "05 / ČASTÉ OTÁZKY", faqTitle: "Co vás nejčastěji zajímá?", faq: [
      ["Jak často mám nový piercing čistit?", "Obvykle stačí jemné čištění 1–2× denně, pokud vám piercer nedoporučil jiný postup. Příliš časté čištění může tkáň podráždit a zpomalit hojení. Důležitá je pravidelnost, nikoliv množství použitých přípravků."],
      ["Čím mám piercing ošetřovat?", "Doporučujeme sterilní fyziologický roztok určený k oplachování ran, s obsahem 0,9 % NaCl a bez dalších přísad. Vhodný je také Octenisept.","Vyhněte se alkoholu, peroxidu vodíku, agresivní dezinfekci a domácím solným roztokům. Po očištění místo jemně osušte čistou jednorázovou gázou."],
      ["Musím při čištění otáčet šperkem?", "Ne. Otáčení ani posouvání šperku není potřeba a může narušovat hojící se tkáň. Piercing čistěte jemně, bez zbytečné manipulace."],
      ["Jsou stroupky kolem piercingu normální?", "Ano. Během hojení se může objevovat malé množství bělavého až nažloutlého sekretu, který po zaschnutí vytváří krusty.", "Nestrhávejte je násilím. Při běžném oplachování nechte usazeniny změknout a odstraňujte pouze to, co jde snadno a bez podráždění."],
      ["Mohu se s novým piercingem sprchovat nebo koupat?", "Sprchování je obvykle vhodnější než koupel ve vaně. Po sprchování piercing jemně osušte.", "Během hojení doporučujeme vyhnout se ponořování piercingu do bazénů, vířivek, jezer a dalších vodních ploch, kde hrozí podráždění nebo kontaminace."],
      ["Mohu sportovat?", "Ano, běžná fyzická aktivita je během hojení možná. Důležité je chránit piercing před nárazy, tlakem, třením a kontaktem se znečištěnými povrchy.", "Pokud konkrétní aktivita piercing dráždí, raději ji dočasně omezte."],
      ["Mohu spát na straně nového piercingu?", "Čerstvý piercing by neměl být vystaven dlouhodobému tlaku. To platí zejména pro piercingy ušní chrupavky, u kterých může tlak při spánku způsobit podráždění nebo ovlivnit úhel piercingu.", "Snažte se spát na druhé straně a udržujte povlečení čisté."],
      ["Kdy mohu vyměnit šperk?", "Záleží na typu piercingu, jeho umístění a průběhu hojení. Některé piercingy potřebují po odeznění počátečního otoku výměnu za kratší šperk, takzvaný downsize.", "Takovou výměnu by měl během hojení provést profesionální piercer. Se samostatnou výměnou šperku raději počkejte, až bude piercing dostatečně zahojený."],
      ["Jak poznám, že se piercing hojí správně?", "V počáteční fázi je běžná mírná citlivost, otok, zarudnutí nebo drobné krvácení. Později se může objevovat svědění a malé množství zaschlého sekretu.", "Hojení není vždy rovnoměrné. I když piercing navenek vypadá zahojený, tkáň uvnitř může být stále citlivá."],
      ["Co dělat, když piercing bolí, otéká nebo se zhoršuje?", "Pokud se bolest, zarudnutí nebo otok výrazně zhoršují, místo je horké, objevuje se hnisavý výtok nebo máte horečku či zimnici, neodkládejte lékařské vyšetření.", "Při podezření na infekci šperk sami nevyndávejte, pokud vám to nedoporučí lékař.", "Pokud jde o mírné podráždění bez těchto příznaků, můžeme společně zkontrolovat vhodnost šperku a dosavadní péči."],
      ["Potřebuje piercing jazyka nebo rtu jinou péči?", "Ano. Piercingy v dutině ústní vyžadují také ústní hygienu a vhodné vyplachování úst, například čistou vodou nebo doporučenou ústní vodou bez alkoholu.", "Po odeznění počátečního otoku je často nutné zkrátit šperk, aby zbytečně nedráždil zuby a dásně. Konkrétní postup vám vysvětlíme při aplikaci."],
    ],
    consultLabel: "06 / KONZULTACE", consultTitle: "Nejste si jistí, zda se piercing hojí správně?", consultText: "Pokud máte otázky ohledně hojení nebo péče, rádi vám poradíme a případně doporučíme osobní kontrolu. Při podezření na infekci neodkládejte návštěvu lékaře.", consultButton: "REZERVOVAT KONZULTACI", image1: "Ucho s několika šperky z portfolia Black Lotus", image2: "Piercing chrupavky ucha s ozdobným šperkem",
  },
  en: {
    eyebrow: "CARE / BLACK LOTUS", title: "PIERCING CARE", intro: "A short guide to care, healing and everything worth knowing before and after your piercing.", onPage: "ON THIS PAGE",
    nav: ["Caring for a new piercing", "Healing time", "The healing process", "Piercings for minors", "Frequently asked questions"],
    careLabel: "01 / NEW PIERCING CARE", careTitle: "Five principles of good aftercare.", careIntro: "Good aftercare does not need to be complicated. Cleanliness, patience and as little unnecessary interference as possible matter most. Healing needs time and calm.", cleaningTitle: "How should you clean your piercing?", principlesTitle: "Five principles of good aftercare",
    steps: [["Wash your hands", "Wash your hands thoroughly before touching or cleaning your piercing."], ["Clean gently", "Use sterile saline containing 0.9% NaCl, with no added ingredients. Do not rotate the jewelry while cleaning."], ["Dry carefully", "Gently dry the piercing with clean, disposable gauze. Avoid fabric towels, which can catch on the jewelry."]],
    principles: [["Leave the jewelry alone.", "Do not rotate, move or play with the jewelry. Unnecessary movement may irritate healing tissue. Do not remove the jewelry yourself during healing; touch it only when necessary and always with clean hands."], ["Keep the piercing clean.", "Always wash your hands first. Clean gently with sterile saline containing 0.9% NaCl and no additives. Do not scrub the piercing or clean it more often than needed."], ["Protect it from irritation.", "Avoid pressure, friction, snagging and sleeping directly on a fresh piercing. Be mindful of clothing, headphones, hair and cosmetics. Avoid submerging the piercing in pools, hot tubs and natural bodies of water while it heals."], ["Give your body time.", "Healing happens gradually and every body responds differently. Enough sleep, a balanced diet and overall health support healing. A piercing may look healed before the tissue inside has fully recovered."], ["Do not experiment with aftercare.", "Do not use alcohol, hydrogen peroxide, harsh disinfectants, ointments or home remedies without professional advice. If you are unsure about healing, contact your piercer. If you suspect an infection, seek medical care."]],
    durationLabel: "02 / HEALING TIME", durationTitle: "Every piercing needs its own time.", durationIntro: ["Healing is individual. It depends on placement, anatomy, overall health and aftercare.", "These timeframes are approximate. A piercing may look healed on the surface while the tissue inside has not yet fully recovered."],
    durations: [["EAR", [["Earlobe", "6–8 weeks or longer"], ["Helix / Flat", "6–9 months or longer"], ["Conch / Daith / Rook", "6–9 months or longer"], ["Tragus", "6–9 months or longer"]]], ["FACE", [["Nostril", "3–4 months or longer"], ["Septum", "6–8 weeks or longer"], ["Lip / Labret", "2–3 months or longer"]]], ["BODY", [["Navel", "6–9 months or longer"], ["Tongue", "6–8 weeks or longer"], ["Surface piercing", "6–9 months or longer"]]]] as [string, string[][]][],
    noteTitle: "Important to know", durationNote: ["Healing time is not the same as the date for the first jewelry change. Some piercings need the initial jewelry shortened while they are still healing.", "Always consult your piercer about changing jewelry and choosing the right size."],
    progressLabel: "03 / HEALING PROCESS", progressTitle: "Healing is not linear.", progressIntro: "Every body heals differently. A piercing may seem calm for several days and then become sensitive or mildly irritated again. What matters is the overall course of healing and knowing when a reaction is normal and when it needs attention.", normalTitle: "What is normal during healing?", normal: [["Tenderness and mild swelling.", "Especially during the first days after the procedure."], ["Light bleeding or bruising.", "These may appear shortly after the procedure."], ["Itching and small crusts.", "White to pale-yellow fluid may dry into crusts around the jewelry."], ["Changes in sensitivity.", "Healing tissue can react to pressure, sleeping on it or accidentally catching the jewelry."]],
    piercerTitle: "When should you contact your piercer?", piercerText: ["If your piercing repeatedly becomes irritated, a small bump develops around it, the jewelry feels tight or its position changes, we recommend an in-person check-up.", "An unsuitable jewelry size, mechanical irritation or incorrect aftercare may be the cause. An early consultation can help identify the problem."], doctorTitle: "When should you see a doctor?", doctorIntro: "Watch for these signs in particular:", doctorSigns: ["Significantly worsening pain or swelling.", "Severe or spreading redness and heat around the piercing.", "Thick, pus-like discharge.", "Fever, chills or feeling generally unwell."], doctorText: "These symptoms may signal an infection. Do not delay a medical assessment, and do not remove the jewelry yourself unless a doctor advises you to.", progressNote: "A piercing may look healed long before the tissue inside has recovered. The absence of pain does not necessarily mean it is time to change the jewelry.",
    minorsLabel: "04 / MINORS", minorsTitle: "Piercings for minors.", minorsIntro: "We approach every young client individually. Age matters, but so do anatomy, safety and, above all, the child's readiness.", ages: [["6+", "From age 6 — earlobe piercings", "We perform earlobe piercings from age six. Even so, we encourage parents not to rush a child's first piercing. The child should want it, understand what to expect and be ready to take part in aftercare.", "Every child develops at their own pace. We believe it is better to wait than to do the procedure too early."], ["13+", "From age 13 — other piercings", "From age thirteen, we also perform other types of piercing, including ear cartilage piercings. We do not perform intimate piercings on minors.", "We assess each piercing individually, taking anatomy, health and the client's readiness into account."]], consentTitle: "Legal guardian's consent", consent: ["For all clients under 18, we require a legal guardian to be present in person and a completed consent form.", "The form includes the guardian's consent to the piercing, the minor's details and confirmation that the client has been informed about the procedure and aftercare.", "You can download, print and prepare the form before visiting the studio."], download: "DOWNLOAD CONSENT FORM (PDF)", moreMinors: "MORE ABOUT PIERCINGS FOR MINORS",
    faqLabel: "05 / FREQUENTLY ASKED QUESTIONS", faqTitle: "What do you ask us most often?", faq: [
      ["How often should I clean a new piercing?", "Gentle cleaning once or twice a day is usually enough unless your piercer recommends otherwise. Cleaning too often can irritate the tissue and slow healing. Consistency matters more than using lots of products."],
      ["What should I use to care for my piercing?", "We recommend sterile saline intended for rinsing wounds, containing 0.9% NaCl with no additional ingredients. Octenisept is also suitable.","Avoid alcohol, hydrogen peroxide, harsh disinfectants and homemade saline. Gently dry the area with clean, disposable gauze afterwards."],
      ["Should I rotate the jewelry while cleaning?", "No. Rotating or moving the jewelry is unnecessary and can disturb healing tissue. Clean gently without unnecessary handling."],
      ["Are crusts around the piercing normal?", "Yes. A small amount of white to pale-yellow fluid can appear during healing and dry into crusts.", "Do not pull them off. Let deposits soften during normal rinsing, and remove only what comes away easily without irritation."],
      ["Can I shower or swim with a new piercing?", "A shower is usually preferable to a bath. Gently dry the piercing afterwards.", "During healing, we recommend avoiding submerging it in pools, hot tubs, lakes and other bodies of water where irritation or contamination is possible."],
      ["Can I exercise?", "Yes, normal physical activity is possible while healing. Protect the piercing from impact, pressure, friction and contact with dirty surfaces.", "If a particular activity irritates it, temporarily reduce or avoid that activity."],
      ["Can I sleep on the side of a new piercing?", "A fresh piercing should not be exposed to prolonged pressure. This is especially important for ear cartilage piercings, where pressure during sleep can cause irritation or affect the angle of the piercing.", "Try sleeping on the other side and keep your bedding clean."],
      ["When can I change the jewelry?", "It depends on the piercing type, placement and healing progress. Some piercings need a shorter piece of jewelry once the initial swelling has gone down; this is called downsizing.", "A professional piercer should do this while the piercing is healing. Wait until it is sufficiently healed before changing jewelry yourself."],
      ["How can I tell if it is healing properly?", "Mild tenderness, swelling, redness or a little bleeding can be normal at first. Later, itching and small amounts of dried fluid may appear.", "Healing is not always even. The tissue inside may still be sensitive even if the piercing looks healed on the outside."],
      ["What if it hurts, swells or gets worse?", "If pain, redness or swelling worsen significantly, the area feels hot, pus-like discharge appears, or you have fever or chills, seek medical attention without delay.", "Do not remove the jewelry yourself if you suspect an infection unless a doctor tells you to.", "For mild irritation without these symptoms, we can check the fit of your jewelry and your current aftercare together."],
      ["Do tongue or lip piercings need different care?", "Yes. Oral piercings also require good oral hygiene and appropriate rinsing, for example with clean water or a recommended alcohol-free mouthwash.", "Once the initial swelling goes down, the jewelry often needs to be shortened to avoid irritating the teeth and gums. We will explain the specific steps during your appointment."],
    ],
    consultLabel: "06 / CONSULTATION", consultTitle: "Not sure whether your piercing is healing well?", consultText: "If you have questions about healing or aftercare, we are happy to advise and, if needed, recommend an in-person check-up. If you suspect an infection, do not delay seeing a doctor.", consultButton: "BOOK A CONSULTATION", image1: "Ear with several pieces of jewelry from the Black Lotus portfolio", image2: "Ear cartilage piercing with decorative jewelry",
  },
};

const ids = ["aftercare", "healing-time", "healing", "minors", "faq"];
const number = (index: number) => String(index + 1).padStart(2, "0");

// Rozvržení podle schématu (stejná pravidla jako Ceník a Studio):
// hlavička → lepicí záložky → 01 péče → 02 doba hojení → 03 průběh (tmavý pás) → 04 nezletilí → 05 FAQ → tmavý pás konzultace.
export default function CarePage({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const head = (label: string, title: string, intro: React.ReactNode) => (
    <div className="st-head"><div><p className="st-label">{label}</p><h2>{title}</h2></div><div className="cv-head-intro">{intro}</div></div>
  );
  return <main className="page page-care care-v2">
    <Header lang={lang} slug="care" />
    <section className="page-hero frame">
      <p className="eyebrow">{t.eyebrow}</p>
      <h1>{t.title}</h1>
      <p className="page-intro">{t.intro}</p>
    </section>

    <StudioTabs label={t.onPage} items={t.nav.map((label, i) => [label, ids[i]])} />

    <section id="aftercare" className="st-section frame">
      {head(t.careLabel, t.careTitle, <p>{t.careIntro}</p>)}
      <h3 className="cv-subtitle">{t.cleaningTitle}</h3>
      <div className="cv-steps">{t.steps.map(([title, body], i) => <article key={title}><span>{number(i)}</span><h4>{title}</h4><p>{body}</p></article>)}</div>
      <div className="cv-split">
        <img src="/assets/care-ear-jewelry.webp" alt={t.image1} loading="lazy" width="1080" height="1440" />
        <ol className="cv-list">{t.principles.map(([title, body], i) => <li key={title}><span>{number(i)}</span><div><h4>{title}</h4><p>{body}</p></div></li>)}</ol>
      </div>
    </section>

    <section id="healing-time" className="st-section frame">
      {head(t.durationLabel, t.durationTitle, t.durationIntro.map(p => <p key={p}>{p}</p>))}
      <div className="cv-duration">
        <div className="cv-duration-table">{t.durations.map(([category, rows]) => <div key={category}><h3>{category}</h3>{rows.map(([name, time]) => <div className="cv-duration-row" key={name}><span>{name}</span><span>{time}</span></div>)}</div>)}</div>
        <aside>
          <img src="/assets/care-ear-cartilage.webp" alt={t.image2} loading="lazy" width="1080" height="1316" />
          <div className="cv-note"><h3>{t.noteTitle}</h3>{t.durationNote.map(p => <p key={p}>{p}</p>)}</div>
        </aside>
      </div>
    </section>

    <section id="healing" className="st-section cv-dark">
      <div className="frame">
        {head(t.progressLabel, t.progressTitle, <p>{t.progressIntro}</p>)}
        <div className="cv-healing">
          <div><h3>{t.normalTitle}</h3><ul>{t.normal.map(([title, body]) => <li key={title}><strong>{title}</strong> {body}</li>)}</ul></div>
          <div><h3>{t.piercerTitle}</h3>{t.piercerText.map(p => <p key={p}>{p}</p>)}</div>
          <div><h3>{t.doctorTitle}</h3><p>{t.doctorIntro}</p><ul>{t.doctorSigns.map(sign => <li key={sign}>{sign}</li>)}</ul><p>{t.doctorText}</p></div>
        </div>
        <aside className="cv-dark-note"><strong>{t.noteTitle}</strong><p>{t.progressNote}</p></aside>
      </div>
    </section>

    <section id="minors" className="st-section frame">
      {head(t.minorsLabel, t.minorsTitle, <p>{t.minorsIntro}</p>)}
      <div className="cv-ages">{t.ages.map(([age, title, first, second]) => <article key={age}><span>{age}</span><h3>{title}</h3><p>{first}</p><p>{second}</p></article>)}</div>
      <div className="cv-consent">
        <h3>{t.consentTitle}</h3>
        <div>
          {t.consent.map(p => <p key={p}>{p}</p>)}
          <div className="cv-consent-actions">
            <a className="button button-dark" href="/documents/formular-pro-nezletile.pdf" download="formular-pro-nezletile.pdf">{t.download} <ArrowIcon /></a>
            <a className="text-link" href={`${lang === "en" ? "/en" : ""}/journal/${lang === "en" ? "piercing-for-minors" : "piercing-u-nezletilych"}`}>{t.moreMinors} <ArrowIcon /></a>
          </div>
        </div>
      </div>
    </section>

    <section id="faq" className="st-section cv-faq frame">
      <div className="cv-faq-head"><p className="st-label">{t.faqLabel}</p><h2>{t.faqTitle}</h2></div>
      <div className="care-guide-faq">{t.faq.map(([question, ...answers], i) => <div className={`care-guide-faq-item ${openFaq === i ? "is-open" : ""}`} key={question}><h3><button type="button" aria-expanded={openFaq === i} aria-controls={`care-answer-${i}`} onClick={() => setOpenFaq(openFaq === i ? null : i)}><span className="care-guide-faq-number">{number(i)}</span><span>{question}</span><span className="care-guide-faq-toggle" aria-hidden="true">{openFaq === i ? "−" : "+"}</span></button></h3><div id={`care-answer-${i}`} className="care-guide-faq-answer" aria-hidden={openFaq !== i}><div>{answers.map(p => <p key={p}>{p}</p>)}</div></div></div>)}</div>
    </section>

    <section id="consultation" className="booking-band frame st-cta">
      <p>{t.consultLabel}</p>
      <h2>{t.consultTitle}</h2>
      <p className="st-cta-text">{t.consultText}</p>
      <a href="https://n571820.alteg.io/" data-url="https://n571820.alteg.io/" className="button button-light ms_booking">{t.consultButton} <ArrowIcon /></a>
    </section>
    <Footer lang={lang} />
    <Script src="https://w571820.alteg.io/widgetJS" strategy="afterInteractive" />
  </main>;
}
