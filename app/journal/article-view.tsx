import ArrowIcon from "../arrow-icon";
import Link from "../native-link";
import { Footer, Header } from "../site";
import ArticleToc from "./article-toc";
import type { SectionExtra } from "./article-media";
import CoverImage from "./cover-image";
import RichText from "./rich-text";
import SectionExtras from "./section-extras";

type Lang = "cs" | "en";
type Summary = { tag: string; title: string; lead: string };
type Data = Summary & { sections: readonly (readonly [string, string])[] };

const copy = {
  cs: { all: "VŠECHNY ČLÁNKY", toc: "OBSAH ČLÁNKU", ctaLabel: "KONZULTACE", ctaTitle: "Máte otázku ke svému piercingu?", ctaButton: "REZERVOVAT KONZULTACI", relatedLabel: "DALŠÍ ČLÁNKY", related: "Čtěte také", read: "ČÍST", base: "/journal" },
  en: { all: "ALL ARTICLES", toc: "IN THIS ARTICLE", ctaLabel: "CONSULTATION", ctaTitle: "Have a question about your piercing?", ctaButton: "BOOK A CONSULTATION", relatedLabel: "MORE ARTICLES", related: "Read next", read: "READ", base: "/en/journal" },
};

// Kotva části článku z jejího nadpisu: „Implantátový titan ASTM F-136“ → implantatovy-titan-astm-f-136
function anchor(title: string) {
  return title.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

// „MATERIÁLY / 09 MIN“ → „MATERIÁLY · 9 MIN“ (štítek nad nadpisem a na kartičkách)
function tagLabel(tag: string) {
  return tag.replace(/\s*\/\s*0?(\d+)\s*MIN/, " · $1 MIN");
}

// Společná šablona článku pro češtinu i angličtinu.
export default function ArticleView({ lang, slug, switchSlug, data, media, related }: {
  lang: Lang; slug: string; switchSlug: string; data: Data;
  media?: Record<string, SectionExtra>; related: (readonly [string, Summary])[];
}) {
  const t = copy[lang];
  const parts = data.sections.map(([title, text]) => ({ title, text, id: anchor(title) }));
  return <main className="page page-article">
    <Header lang={lang} slug={`journal/${slug}`} switchSlug={`journal/${switchSlug}`} />
    <article className="ar frame">
      <header className="ar-hero">
        <Link href={t.base} className="ar-back"><ArrowIcon back /> {t.all}</Link>
        <div className="ar-hero-grid">
          <div className="ar-hero-text">
            <p className="st-label">{tagLabel(data.tag)}</p>
            <h1>{data.title}</h1>
            <p className="ar-lead">{data.lead}</p>
          </div>
          <figure className="ar-cover"><CoverImage lang={lang} slug={slug} sizes="(max-width: 900px) 100vw, 420px" eager /></figure>
        </div>
      </header>
      <div className="ar-layout">
        <aside className="ar-aside"><ArticleToc label={t.toc} items={parts.map(p => [p.title, p.id])} /></aside>
        <div className="ar-body">{parts.map((p, i) => <section id={p.id} key={p.id}>
          <span>{String(i + 1).padStart(2, "0")}</span>
          <h2>{p.title}</h2>
          <RichText text={p.text} />
          <SectionExtras extra={media?.[p.title]} lang={lang} />
        </section>)}</div>
      </div>
    </article>
    <section className="booking-band frame st-cta">
      <p>{t.ctaLabel}</p>
      <h2>{t.ctaTitle}</h2>
      <Link href="https://n571820.alteg.io/" className="button button-light">{t.ctaButton} <ArrowIcon /></Link>
    </section>
    <section className="ar-related frame" aria-labelledby="related-articles">
      <div className="ar-related-head">
        <div><p className="st-label">{t.relatedLabel}</p><h2 id="related-articles">{t.related}</h2></div>
        <Link href={t.base} className="text-link">{t.all} <span><ArrowIcon /></span></Link>
      </div>
      <div className="jl-grid">{related.map(([rs, r]) => <Link className="jcard" href={`${t.base}/${rs}`} key={rs}>
        <CoverImage lang={lang} slug={rs} sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 420px" />
        <span>{tagLabel(r.tag).replace(/ · .*/, "")}</span>
        <h3>{r.title}</h3>
        <p>{r.lead}</p>
        <b>{t.read} · {tagLabel(r.tag).replace(/.* · /, "")} <ArrowIcon /></b>
      </Link>)}</div>
    </section>
    <Footer lang={lang} />
  </main>;
}
