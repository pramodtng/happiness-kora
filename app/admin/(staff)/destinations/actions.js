"use server";

import { revalidatePath } from "next/cache";
import { getStaffClient } from "@/lib/supabase/staff";
import { formatDestinationSlug } from "@/utils/destination-slug.mjs";
import { destinationKeys } from "@/utils/destinations.mjs";

const requiredFields = [
  "name",
  "slug",
  "label",
  "description",
  "highlights",
  "best_time",
];
const imageTypes = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

const uuidPattern = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i;

export async function saveDestination(mode, id, formData, revision) {
  const { supabase, error: staffError } = await getStaffClient();
  if (staffError) return { error: staffError };
  if (
    !["add", "edit", "delete"].includes(mode) ||
    (mode !== "add" &&
      (typeof id !== "string" || !uuidPattern.test(id)))
  ) {
    return { error: "Select a valid destination." };
  }
  if (mode === "edit" && (typeof revision !== "string" || !uuidPattern.test(revision))) {
    return { error: "Reload this destination before saving." };
  }

  const destinations = supabase.from("destinations");
  let query;
  if (mode === "delete") {
    query = destinations.delete().eq("id", id);
  } else {
    const read = (field) => {
      const value = formData.get(field);
      return typeof value === "string" ? value.trim() : "";
    };
    const fields = Object.fromEntries(
      requiredFields.map((field) => [field, read(field)]),
    );
    if (Object.values(fields).some((value) => !value))
      return { error: "Complete all required fields." };
    fields.slug = formatDestinationSlug(fields.slug);
    if (!fields.slug)
      return {
        error: "Enter a slug with at least one Latin letter or number.",
      };
    const imageKey = read("image_key");
    if (imageKey && !destinationKeys.includes(imageKey))
      return { error: "Choose a valid destination key." };
    fields.image_key = imageKey || null;
    fields.elevation = read("elevation");
    fields.published = formData.has("published");

    const images = formData
      .getAll("images")
      .filter((file) => file instanceof File && file.size > 0);
    if (
      images.some((file) => !Object.hasOwn(imageTypes, file.type)) ||
      images.reduce((size, file) => size + file.size, 0) > 5242880
    ) {
      return {
        error: "Choose JPG, PNG, WebP, or AVIF images totalling up to 5 MB.",
      };
    }
    if (images.length) {
      const storage = supabase.storage.from("destination-images");
      fields.cover = [];
      for (const file of images) {
        const path = `${crypto.randomUUID()}.${imageTypes[file.type]}`;
        const { error } = await storage.upload(path, file, {
          contentType: file.type,
        });
        if (error)
          return {
            error:
              "An image could not be uploaded. Check the destination image bucket and try again.",
          };
        fields.cover.push({
          url: storage.getPublicUrl(path).data.publicUrl,
          alternativeText: fields.name,
        });
      }
    } else if (formData.has("clear_gallery")) {
      fields.cover = [];
    }
    // shortcut: retain uploaded files until Storage cleanup is introduced.
    query =
      mode === "add"
        ? destinations.insert(fields)
        : destinations.update(fields).eq("id", id).eq("revision", revision);
  }

  const { data, error } = await query.select("id").maybeSingle();
  if (!error && !data && mode === "edit") return { error: "This destination changed or was deleted while you were editing. Copy any unsaved changes, then reload." };
  if (error?.code === "23505") return { error: "That slug is already in use.", field: "slug" };
  if (error || !data)
    return {
      error: "Could not save the change. Refresh the list and try again.",
    };
  revalidatePath("/admin/destinations");
  revalidatePath("/destinations");
  revalidatePath("/");
  return { saved: true };
}
