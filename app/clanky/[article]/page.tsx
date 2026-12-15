import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OG_IMAGE, SITE_NAME } from "../../seo";

import ArticleView from "../../journal/article-view";
import { articles } from "../../journal/articles";
import { articleMedia } from "../../journal/article-media";
import { coverOf } from "../../journal/covers";

export function generateStaticParams() { return Object.keys(articles).map(article => ({ article })); }

export async function generateMetadata({ params }: { params: Promise<{ article: string }> }): Promise<Metadata> {
  const { article } = await params;
  const data = articles[article as keyof typeof articles];
  if (!data) return {};
  const seo = "seo" in data ? data.seo : undefined;
  return {
    title: data.seoTitle, // krátký titulek pro Google (do ~60 znaků)
    description: seo?.description ?? data.lead,
    keywords: seo ? [...seo.keywords] : undefined,
    alternates: {
      canonical: `/clanky/${article}`,
      languages: {
        cs: `/clanky/${article}`,
        en: `/en/journal/${data.en}`,
      },
    },
    openGraph: {
      type: "article",
      locale: "cs_CZ",
      title: data.title,
      description: seo?.description ?? data.lead,
      url: `/clanky/${article}`,
      siteName: SITE_NAME,
      images: (() => { const c = coverOf("cs", article); return c ? [{ url: c.src, width: c.size, height: c.size, alt: c.alt.cs }] : [OG_IMAGE]; })(),
    },
  };
}

export default async function Article({ params }: { params: Promise<{ article: string }> }) {
  const { article } = await params;
  const data = articles[article as keyof typeof articles];
  if (!data) notFound();
  // Čtěte také: ručně vybrané související články (pole related v articles.ts).
  const media = articleMedia.cs[article];
  const relatedArticles = data.related.map(slug => [slug, articles[slug]] as const);
  return <ArticleView lang="cs" slug={article} switchSlug={data.en} data={data} media={media} related={relatedArticles} />;
}
