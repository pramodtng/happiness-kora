import { importStrapiMedia } from "./import-strapi-media.mjs";
import { legacyDrukPath } from "../utils/itineraries.mjs";

await importStrapiMedia({
  collection: "itineraries",
  bucket: "itinerary-images",
  mediaField: "image",
  toRow: (record, image) => ({
    slug: record.slug || (record.title === legacyDrukPath.title ? legacyDrukPath.slug : record.documentId),
    legacy_document_id: record.documentId,
    title: record.title,
    categories: record.categories,
    description: record.description,
    highlights: record.highlights,
    duration: record.duration?.trim() ?? "",
    image,
    published: true,
    created_at: record.createdAt,
  }),
});
