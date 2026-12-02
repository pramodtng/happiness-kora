import { createHash } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

export async function importStrapiMedia({ collection, bucket, mediaField, toRow }) {
  const write = process.argv.includes("--write");
  const { STRAPI_URL, SUPABASE_URL, SUPABASE_SECRET_KEY } = process.env;
  if (!STRAPI_URL || (write && (!SUPABASE_URL || !SUPABASE_SECRET_KEY))) {
    throw new Error("Set STRAPI_URL and, for --write, SUPABASE_URL and SUPABASE_SECRET_KEY.");
  }

  const supabase = write ? createClient(SUPABASE_URL, SUPABASE_SECRET_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  }) : null;
  const storage = supabase?.storage.from(bucket);
  const imageExtensions = new Map([["image/jpeg", "jpg"], ["image/png", "png"], ["image/webp", "webp"], ["image/avif", "avif"]]);
  const images = new Map();

  if (supabase) {
    const { error } = await supabase.from(collection).select("id", { head: true }).limit(1);
    if (error) throw new Error(`The Supabase ${collection} table is unavailable. Apply the migration first. ${error.message}`);
  }

  async function copyImage(path) {
    const url = new URL(path, STRAPI_URL);
    if (!images.has(url.href)) {
      const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
      const type = response.headers.get("content-type")?.split(";")[0];
      const extension = imageExtensions.get(type);
      if (!response.ok || !extension) throw new Error(`Unsupported or unavailable image: ${url.pathname}`);
      const bytes = Buffer.from(await response.arrayBuffer());
      if (!bytes.length || bytes.length > 5242880) throw new Error(`Image size is outside bucket limits: ${url.pathname}`);
      let publicUrl = url.href;
      if (storage) {
        const key = `imported/${createHash("sha256").update(bytes).digest("hex")}.${extension}`;
        const { error } = await storage.upload(key, bytes, { contentType: type, upsert: true });
        if (error) throw new Error(`Image upload failed: ${error.message}`);
        publicUrl = storage.getPublicUrl(key).data.publicUrl;
      }
      images.set(url.href, publicUrl);
    }
    return images.get(url.href);
  }

  const endpoint = new URL(`/api/${collection}`, STRAPI_URL);
  endpoint.search = new URLSearchParams({ status: "published", sort: "createdAt:asc", populate: mediaField, "pagination[pageSize]": "100" });
  const records = [];
  for (let page = 1; ; page += 1) {
    endpoint.searchParams.set("pagination[page]", String(page));
    const response = await fetch(endpoint, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error(`Strapi ${collection} returned HTTP ${response.status}`);
    const { data, meta } = await response.json();
    if (!Array.isArray(data)) throw new Error("Invalid Strapi response.");
    records.push(...data);
    if (page >= (meta?.pagination?.pageCount ?? 1)) break;
  }
  if (!records.length) throw new Error(`No published ${collection} were found in Strapi.`);

  const rows = [];
  for (const record of records) {
    const cover = [];
    for (const image of record[mediaField] ?? []) {
      const formats = {};
      for (const [name, format] of Object.entries(image.formats ?? {})) {
        formats[name] = { url: await copyImage(format.url), width: format.width };
      }
      cover.push({ url: await copyImage(image.url), alternativeText: image.alternativeText || record.imageAlt || "", caption: image.caption, width: image.width, formats });
    }
    rows.push(toRow(record, cover));
  }

  if (supabase) {
    const { error } = await supabase.from(collection).upsert(rows, { onConflict: "slug", ignoreDuplicates: true });
    if (error) throw new Error(`Import failed: ${error.message}`);
  }
  console.log(`${write ? "Imported or already present" : "Checked"}: ${rows.length} ${collection} and ${images.size} image files.`);
}
