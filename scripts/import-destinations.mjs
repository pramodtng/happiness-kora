import { importStrapiMedia } from "./import-strapi-media.mjs";

await importStrapiMedia({
  collection: "destinations",
  bucket: "destination-images",
  mediaField: "cover",
  toRow: (record, cover) => ({
    slug: record.slug, name: record.name, label: record.label, description: record.description,
    highlights: record.highlights, best_time: record.bestTime, elevation: record.elevation ?? "",
    cover, image_key: record.imageKey ?? null, published: true, created_at: record.createdAt,
  }),
});
