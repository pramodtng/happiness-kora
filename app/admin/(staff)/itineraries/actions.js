"use server";

import { revalidatePath } from "next/cache";
import { getStaffClient } from "@/lib/supabase/staff";
import { formatDestinationSlug } from "@/utils/destination-slug.mjs";
import { itineraryCategories } from "@/utils/itineraries.mjs";

const requiredFields = ["title", "categories", "description", "highlights"];
const imageTypes = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" };

const uuidPattern = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i;

export async function saveItinerary(mode, id, formData, revision) {
  const { supabase, error: staffError } = await getStaffClient();
  if (staffError) return { error: staffError };
  if (!["add", "edit", "delete"].includes(mode) || (mode !== "add" &&
    (typeof id !== "string" || !uuidPattern.test(id)))) {
    return { error: "Select a valid itinerary." };
  }
  if (mode === "edit" && (typeof revision !== "string" || !uuidPattern.test(revision))) {
    return { error: "Reload this itinerary before saving." };
  }

  const itineraries = supabase.from("itineraries");
  let query;
  if (mode === "delete") {
    query = itineraries.delete().eq("id", id);
  } else {
    const read = (field) => {
      const value = formData.get(field);
      return typeof value === "string" ? value.trim() : "";
    };
    const fields = Object.fromEntries(requiredFields.map((field) => [field, read(field)]));
    if (Object.values(fields).some((value) => !value)) return { error: "Complete all required fields." };
    if (mode === "add") {
      fields.slug = formatDestinationSlug(read("slug"));
      if (!fields.slug || fields.slug.length > 100) return { error: "Enter a slug of up to 100 characters." };
    }
    if (!itineraryCategories.includes(fields.categories)) return { error: "Choose a valid category." };
    fields.duration = read("duration");
    if (fields.duration && !/^(?:[1-9]\d*\s*days?(?:\s*\/\s*(?:0|[1-9]\d*)\s*nights?)?|[1-9]\d*\s*nights?)$/i.test(fields.duration)) {
      return { error: "Enter a duration such as 7 Days / 6 Nights, 7 Days, or 6 Nights." };
    }
    fields.published = formData.has("published");

    const images = formData.getAll("images").filter((file) => file instanceof File && file.size > 0);
    if (images.some((file) => !Object.hasOwn(imageTypes, file.type)) || images.reduce((size, file) => size + file.size, 0) > 5242880) {
      return { error: "Choose JPG, PNG, WebP, or AVIF images totalling up to 5 MB." };
    }
    if (images.length) {
      const storage = supabase.storage.from("itinerary-images");
      fields.image = [];
      for (const file of images) {
        const path = `${crypto.randomUUID()}.${imageTypes[file.type]}`;
        const { error } = await storage.upload(path, file, { contentType: file.type });
        if (error) return { error: "An image could not be uploaded. Check the itinerary image bucket and try again." };
        fields.image.push({ url: storage.getPublicUrl(path).data.publicUrl, alternativeText: fields.title });
      }
    } else if (formData.has("clear_gallery")) {
      fields.image = [];
    }
    // shortcut: retain uploaded files until Storage cleanup is introduced.
    query = mode === "add" ? itineraries.insert(fields) : itineraries.update(fields).eq("id", id).eq("revision", revision);
  }

  const { data, error } = await query.select("id").maybeSingle();
  if (!error && !data && mode === "edit") return { error: "This itinerary changed or was deleted while you were editing. Copy any unsaved changes, then reload." };
  if (error?.code === "23505") return { error: "That slug is already in use.", field: "slug" };
  if (error || !data) return { error: "Could not save the change. Refresh the list and try again." };
  revalidatePath("/admin/itineraries");
  revalidatePath("/tours");
  revalidatePath("/tours/[slug]", "page");
  revalidatePath("/plan-your-kora");
  revalidatePath("/sitemap.xml");
  revalidatePath("/");
  return { saved: true };
}
