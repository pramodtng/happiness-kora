import { cache } from "react";
import { connection } from "next/server";
import { normalizeItinerary } from "@/utils/itineraries.mjs";
import { supabaseConfigured, supabaseKey, supabaseUrl } from "@/lib/supabase/config";

// React only deduplicates reads within one request.
export const getItineraries = cache(async (slug) => {
  await connection();

  if (!supabaseConfigured) return { itineraries: [], unavailable: true };
  if (slug !== undefined && !/^[a-zA-Z0-9_-]{1,100}$/.test(slug)) return { itineraries: [] };

  try {
    const pageSize = 100;
    const endpoint = new URL("/rest/v1/itineraries", supabaseUrl);
    endpoint.search = new URLSearchParams({
      select: "slug,legacy_document_id,title,categories,description,highlights,duration,image",
      published: "eq.true",
      order: "created_at.asc,id.asc",
      limit: String(pageSize),
    });
    if (slug !== undefined) endpoint.searchParams.set("or", `(slug.eq.${slug},legacy_document_id.eq.${slug})`);

    const itineraries = [];
    const signal = AbortSignal.timeout(5000);
    for (let offset = 0; ; offset += pageSize) {
      endpoint.searchParams.set("offset", String(offset));
      const response = await fetch(endpoint, { headers: { apikey: supabaseKey }, cache: "no-store", signal });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const rows = await response.json();
      if (!Array.isArray(rows)) throw new Error("Invalid itineraries response");
      for (const row of rows) {
        const itinerary = normalizeItinerary({ ...row, documentId: row.legacy_document_id });
        if (itinerary) itineraries.push(itinerary);
      }
      if (rows.length < pageSize) return { itineraries };
    }
  } catch (error) {
    console.error("Could not load Supabase itineraries:", error.message);
    return { itineraries: [], unavailable: true };
  }
});
