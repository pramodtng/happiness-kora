import { connection } from "next/server";
import {
  supabaseConfigured,
  supabaseKey,
  supabaseUrl,
} from "@/lib/supabase/config";

async function fetchSlidePage(endpoint, timeout) {
  const response = await fetch(endpoint, {
    headers: { apikey: supabaseKey },
    cache: "no-store",
    signal: AbortSignal.timeout(timeout),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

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
    let deadline = performance.now() + 5000;
    for (let offset = 0; ; offset += pageSize) {
      endpoint.searchParams.set("offset", String(offset));
      const data = await fetchSlidePage(endpoint, Math.max(0, Math.ceil(deadline - performance.now())))
        .catch((error) => {
          if (offset !== 0 || error.name !== "TimeoutError") throw error;
          deadline = performance.now() + 3000;
          return fetchSlidePage(endpoint, 3000);
        });
      if (!Array.isArray(data)) throw new Error("Invalid slider response");

      for (const { id, image_url, caption } of data) {
        slides.push({ id, src: image_url, caption, alt: caption });
      }

      if (data.length < pageSize) return slides;
    }
  } catch (error) {
    console.warn("Could not load Supabase slides. Showing the default hero photo.", error.message);
    return [];
  }
}
