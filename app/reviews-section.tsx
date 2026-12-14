import ArrowIcon from "./arrow-icon";
import { SectionIndex, type Lang } from "./site";
import { getGoogleReviews } from "./google-reviews";
import ReviewsTrack from "./reviews-track";

// Sekce RECENZE na úvodní stránce. Data z Google (viz app/google-reviews.ts); bez dat se nevykreslí nic.
const t = {
  cs: {
    index: "07", label: "RECENZE", title: <>Vaše důvěra.<br />Naše motivace.</>,
    count: (n: number) => `${n.toLocaleString("cs-CZ")} hodnocení na Google`,
    note: "Nejrelevantnější recenze podle Google. Google recenze neověřuje.",
    read: "ČÍST NA GOOGLE", all: "ZOBRAZIT VŠECHNY RECENZE", translated: "Přeloženo Googlem",
    prev: "Předchozí recenze", next: "Další recenze", stars: (r: number) => `Hodnocení ${r} z 5`,
  },
  en: {
    index: "07", label: "REVIEWS", title: <>Your trust.<br />Our motivation.</>,
    count: (n: number) => `${n.toLocaleString("en-GB")} ratings on Google`,
    note: "Most relevant reviews according to Google. Google does not verify reviews.",
    read: "READ ON GOOGLE", all: "SEE ALL REVIEWS", translated: "Translated by Google",
    prev: "Previous review", next: "Next review", stars: (r: number) => `Rated ${r} out of 5`,
  },
};

function Stars({ value, label }: { value: number; label: string }) {
  const full = Math.round(value);
  return <span className="reviews-stars" role="img" aria-label={label}>{"★".repeat(full)}<span>{"★".repeat(5 - full)}</span></span>;
}

export default async function ReviewsSection({ lang }: { lang: Lang }) {
  const data = await getGoogleReviews(lang);
  if (!data) return null;
  const c = t[lang];
  const score = data.rating.toLocaleString(lang === "cs" ? "cs-CZ" : "en-GB", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  return <section className="reviews frame section-space" aria-labelledby="reviews-title">
    <SectionIndex index={c.index} label={c.label} />
    <div className="section-title-row"><h2 id="reviews-title">{c.title}</h2><p className="reviews-note">{c.note}</p></div>
    <div className="reviews-layout">
      <div className="reviews-score">
        <b>{score}</b>
        <Stars value={data.rating} label={c.stars(data.rating)} />
        <small>{c.count(data.count)}</small>
        <a className="reviews-attribution" href={data.mapsUri} target="_blank" rel="noopener noreferrer" translate="no">Google Maps</a>
      </div>
      <div className="reviews-main">
        <ReviewsTrack prevLabel={c.prev} nextLabel={c.next} allHref={data.mapsUri} allLabel={<>{c.all} <span><ArrowIcon /></span></>}>
          {data.reviews.map((r, i) => <li key={i} className="reviews-card">
            <Stars value={r.rating} label={c.stars(r.rating)} />
            <p className="reviews-text">{r.text}</p>
            {r.translated && <small className="reviews-translated">{c.translated}</small>}
            <div className="reviews-author">
              {r.authorPhoto && <img src={r.authorPhoto} alt="" width={32} height={32} loading="lazy" decoding="async" referrerPolicy="no-referrer" />}
              <div>
                {r.authorUri ? <a href={r.authorUri} target="_blank" rel="noopener noreferrer">{r.author}</a> : <span>{r.author}</span>}
                <small>{r.when}</small>
              </div>
            </div>
            {r.reviewUri && <a className="reviews-read" href={r.reviewUri} target="_blank" rel="noopener noreferrer">{c.read} <span><ArrowIcon /></span></a>}
          </li>)}
        </ReviewsTrack>
      </div>
    </div>
  </section>;
}
