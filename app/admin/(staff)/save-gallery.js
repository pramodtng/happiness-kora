import { orderSavedPhotos } from "./gallery-order.mjs";

const imageTypes = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" };

export async function saveGallery({ supabase, table, column, bucket, id, revision, title, formData }) {
  const images = formData.getAll("images").filter((file) => file instanceof File && file.size > 0);
  if (images.some((file) => !Object.hasOwn(imageTypes, file.type)) || images.reduce((size, file) => size + file.size, 0) > 5242880) {
    return { error: "Choose JPG, PNG, WebP, or AVIF images totalling up to 5 MB." };
  }

  let photos = [];
  if (id) {
    const { data, error } = await supabase.from(table).select(column).eq("id", id).eq("revision", revision).maybeSingle();
    if (error) return { error: "Could not load the saved photos. Try again." };
    if (!data) return { error: "This record changed or was deleted while you were editing. Copy any unsaved changes, then reload." };
    photos = orderSavedPhotos(data[column], formData.get("gallery_order"));
    if (!photos) return { error: "The photo order could not be saved. Reload the editor and try again." };
  }

  // shortcut: keep storage objects until unreferenced uploads can be cleaned up safely.
  const storage = supabase.storage.from(bucket);
  for (const file of images) {
    const path = `${crypto.randomUUID()}.${imageTypes[file.type]}`;
    const { error } = await storage.upload(path, file, { contentType: file.type });
    if (error) return { error: "An image could not be uploaded. Try again." };
    photos.push({ url: storage.getPublicUrl(path).data.publicUrl, alternativeText: title });
  }
  return { photos };
}
