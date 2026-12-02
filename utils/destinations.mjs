import { getCmsImages } from "./cms-image.mjs";

export const destinationKeys = ["paro", "thimphu", "punakha", "bumthang", "phobjikha"];

export function normalizeDestination(record, baseUrl) {
  if (!record || typeof record.slug !== "string" || typeof record.name !== "string") return null;

  const [cover, ...gallery] = getCmsImages(record.cover, baseUrl);

  return {
    id: record.slug,
    name: record.name,
    label: record.label,
    description: record.description,
    bestTime: record.bestTime,
    elevation: record.elevation,
    highlights: [...new Set((record.highlights ?? "").split(/\r?\n/).map((line) => line.trim()).filter(Boolean))],
    image: destinationKeys.includes(record.imageKey) ? record.imageKey : undefined,
    coverUrl: cover?.src,
    coverSrcSet: cover?.srcSet,
    gallery,
    alt: cover?.alt || record.imageAlt || "",
  };
}
