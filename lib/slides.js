import { connection } from "next/server";
import {
  supabaseConfigured,
  supabaseKey,
  supabaseUrl,
} from "@/lib/supabase/config";

export async function getSlides() {
  if (!supabaseConfigured) return [];
  await connection();

  try {
    const pageSize = 100;
    const endpoint = new URL("/rest/v1/slides", supabaseUrl);
    endpoint.search = new URLSearchParams({
      select: "id,image_url,caption",
      published: "eq.true",
      order: "position.asc,created_at.asc,id.asc",
      limit: String(pageSize),
    });

    const slides = [];
    const signal = AbortSignal.timeout(5000);
    for (let offset = 0; ; offset += pageSize) {
      endpoint.searchParams.set("offset", String(offset));
      const response = await fetch(endpoint, {
        headers: { apikey: supabaseKey },
        cache: "no-store",
        signal,
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error("Invalid slider response");

      for (const { id, image_url, caption } of data) {
        slides.push({ id, src: image_url, caption, alt: caption });
      }

      if (data.length < pageSize) return slides;
    }
  } catch (error) {
    console.error("Could not load Supabase slides:", error.message);
    return [];
  }
}
