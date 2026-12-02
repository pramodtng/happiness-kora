import { connection } from "next/server";
import {
  supabaseConfigured,
  supabaseKey,
  supabaseUrl,
} from "@/lib/supabase/config";

export async function getFaqs() {
  if (!supabaseConfigured) return [];
  await connection();

  try {
    const endpoint = new URL("/rest/v1/faqs", supabaseUrl);
    const pageSize = 100;
    endpoint.search = new URLSearchParams({
      select: "id,question,answer",
      published: "eq.true",
      order: "created_at.asc,id.asc",
      limit: String(pageSize),
    });
    const faqs = [];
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
      if (!Array.isArray(rows)) throw new Error("Invalid FAQs response");
      faqs.push(...rows);
      if (rows.length < pageSize) return faqs;
    }
  } catch (error) {
    console.error("Could not load Supabase FAQs:", error.message);
    return [];
  }
}
