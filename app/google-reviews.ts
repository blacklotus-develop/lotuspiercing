import "server-only";
import { readFile } from "node:fs/promises";

/*
 * Google recenze pro úvodní stránku (Places API (New), Place Details).
 * Klíč se čte jen na serveru z proměnné prostředí GOOGLE_PLACES_API_KEY
 * (Hostinger → Environment variables, lokálně .env.local). Do kódu ho nikdy nevkládejte.
 * Data se obnovují jednou denně: 2 dotazy denně (CZ + EN) ≈ 60 měsíčně,
 * bezplatný limit Google pro tento typ dotazu je 1 000 měsíčně.
 * Bez klíče (nebo při chybě) funkce vrátí null a sekce se na webu vůbec nezobrazí.
 */

// Piercingové studio Black Lotus (https://maps.app.goo.gl/gQLt5m7vFCdRuKzTA). Lze přepsat proměnnou GOOGLE_PLACE_ID.
const DEFAULT_PLACE_ID = "ChIJpc86R-yTC0cR4w4YO05Szrg";
const REVALIDATE_SECONDS = 60 * 60 * 24;
const FIELDS = "displayName,rating,userRatingCount,googleMapsUri,reviews";

export type GoogleReview = {
  rating: number;
  text: string;
  translated: boolean;
  author: string;
  authorUri?: string;
  authorPhoto?: string;
  when: string;
  reviewUri?: string;
};

export type GoogleReviewsData = {
  rating: number;
  count: number;
  mapsUri: string;
  reviews: GoogleReview[];
};

type ApiReview = {
  rating?: number;
  text?: { text?: string; languageCode?: string };
  originalText?: { text?: string; languageCode?: string };
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
  relativePublishTimeDescription?: string;
  googleMapsUri?: string;
};

type ApiPlace = { rating?: number; userRatingCount?: number; googleMapsUri?: string; reviews?: ApiReview[] };

async function loadPlace(lang: "cs" | "en"): Promise<ApiPlace | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  // Jen pro lokální vyzkoušení vzhledu bez klíče: cesta k JSON souboru s ukázkovou odpovědí API.
  const mock = process.env.GOOGLE_REVIEWS_MOCK_FILE;
  if (!key && mock) return JSON.parse(await readFile(mock, "utf8")) as ApiPlace;
  if (!key) return null;
  const placeId = process.env.GOOGLE_PLACE_ID || DEFAULT_PLACE_ID;
  const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=${lang}&regionCode=CZ`, {
    headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": FIELDS },
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) {
    console.error(`Google reviews: HTTP ${res.status}`);
    return null;
  }
  return (await res.json()) as ApiPlace;
}

export async function getGoogleReviews(lang: "cs" | "en"): Promise<GoogleReviewsData | null> {
  try {
    const place = await loadPlace(lang);
    if (!place?.rating || !place.userRatingCount || !place.googleMapsUri) return null;
    const reviews = (place.reviews ?? [])
      .filter(r => r.text?.text && r.authorAttribution?.displayName)
      .map(r => ({
        rating: r.rating ?? 0,
        text: r.text!.text!,
        translated: Boolean(r.originalText?.languageCode && r.text?.languageCode && r.originalText.languageCode !== r.text.languageCode),
        author: r.authorAttribution!.displayName!,
        authorUri: r.authorAttribution?.uri,
        authorPhoto: r.authorAttribution?.photoUri,
        when: r.relativePublishTimeDescription ?? "",
        reviewUri: r.googleMapsUri,
      }));
    if (!reviews.length) return null;
    return { rating: place.rating, count: place.userRatingCount, mapsUri: place.googleMapsUri, reviews };
  } catch (error) {
    console.error("Google reviews:", error instanceof Error ? error.message : error);
    return null;
  }
}
