import { getCmsImages } from "./cms-image.mjs";

const styles = {
  "Cultural & Heritage": "culture",
  "Sacred Kora & Pilgrimage": "pilgrimage",
  "Himalayan Treks": "trek",
  "Festive Specials": "festival",
};

export const itineraryCategories = Object.keys(styles);

export const legacyDrukPath = {
  slug: "druk-path",
  title: "The Druk Path & Tiger’s Nest Kora",
};

export function normalizeItinerary(record, baseUrl) {
  if (!record || typeof record.title !== "string") return null;
  const id = record.slug || (record.title === legacyDrukPath.title ? legacyDrukPath.slug : record.documentId);
  if (typeof id !== "string" || !/^[a-zA-Z0-9_-]{1,100}$/.test(id)) return null;

  const duration = typeof record.duration === "string" ? record.duration.trim() : "";
  const legacyDays = Number(duration.match(/^(\d+)\s*days?\b/i)?.[1]);
  const legacyNights = Number(duration.match(/\b(\d+)\s*nights?\b/i)?.[1]);
  const days = legacyDays || (legacyNights > 0 ? legacyNights + 1 : null);
  const [cover, ...gallery] = getCmsImages(record.image, baseUrl);

  return {
    id,
    documentId: record.documentId,
    title: record.title,
    style: styles[record.categories] ?? "",
    category: record.categories,
    days,
    nights: Number.isFinite(legacyNights) ? legacyNights : days ? days - 1 : undefined,
    duration: duration || (days ? `${days} Days / ${days - 1} Nights` : ""),
    description: record.description,
    image: "mountain",
    imageUrl: cover?.src,
    imageSrcSet: cover?.srcSet,
    gallery,
    imageAlt: cover?.alt || "",
    highlights: typeof record.highlights === "string"
      ? [...new Set(record.highlights.split(/\r?\n/).map((item) => item.trim()).filter(Boolean))]
      : [],
  };
}

export function estimateNights(itinerary) {
  const nights = itinerary?.nights;
  return Number.isInteger(nights) && nights >= 3 && nights <= 16 ? nights : undefined;
}
