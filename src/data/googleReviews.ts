import data from "./google-reviews.json";

export type GoogleReview = {
  authorName: string;
  rating: number;
  dateISO: string;
  text?: string | null;
  title?: string | null;
  ownerReply?: { dateISO: string; text: string } | null;
};

/** Reviews copied by hand from the company's Google profile. */
export const googleReviews = data as {
  googleMapsUrl: string;
  summary: { rating: number; totalReviews: number };
  reviews: GoogleReview[];
};

/** "décembre 2025" (UTC, so the prerendered page and the browser agree). */
export const formatReviewDate = (dateISO: string) =>
  new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(dateISO));
