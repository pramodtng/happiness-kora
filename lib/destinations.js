import { connection } from "next/server";
import { normalizeDestination } from "@/utils/destinations.mjs";
import {
  supabaseConfigured,
  supabaseKey,
  supabaseUrl,
} from "@/lib/supabase/config";

export async function getDestinations() {
  if (!supabaseConfigured) return { destinations: [], unavailable: true };
  await connection();

  try {
    const endpoint = new URL("/rest/v1/destinations", supabaseUrl);
    const pageSize = 100;
    endpoint.search = new URLSearchParams({
      select:
        "slug,name,label,description,highlights,best_time,elevation,cover,image_key",
      published: "eq.true",
      order: "created_at.asc,id.asc",
      limit: String(pageSize),
    });
    const destinations = [];
    const signal = AbortSignal.timeout(5000);
    for (let offset = 0; ; offset += pageSize) {
      endpoint.searchParams.set("offset", String(offset));
      const response = await fetch(endpoint, {
        headers: { apikey: supabaseKey },
        cache: "no-store",
        signal,
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const rows = await response.json();
      if (!Array.isArray(rows))
        throw new Error("Invalid destinations response");
      for (const row of rows) {
        const destination = normalizeDestination({
          ...row,
          bestTime: row.best_time,
          imageKey: row.image_key,
        });
        if (destination) destinations.push(destination);
      }
      if (rows.length < pageSize) return { destinations };
    }
  } catch (error) {
    console.error("Could not load Supabase destinations:", error.message);
    return { destinations: [], unavailable: true };
  }
}
