"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isStaff } from "@/lib/supabase/config";
import { createSupabaseClient } from "@/lib/supabase/server";
import { getStaffClient } from "@/lib/supabase/staff";

const imageExtensions = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/avif", "avif"],
]);

const slideIdPattern = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i;

export async function signIn(_state, formData) {
  const email = formData.get("email");
  const password = formData.get("password");
  if (
    typeof email !== "string" ||
    !email.trim() ||
    email.length > 254 ||
    typeof password !== "string" ||
    !password ||
    password.length > 1024
  ) {
    return { error: "Enter your staff email and password." };
  }

  const supabase = await createSupabaseClient({ writable: true });
  if (!supabase) return { error: "Staff sign-in is unavailable." };

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });
  if (error) {
    return { error: "Unable to sign in with those credentials." };
  }
  if (!isStaff(data.user)) {
    if (data.session) await supabase.auth.signOut({ scope: "local" });
    return {
      error:
        "Your account does not have staff portal access. Ask your project administrator to grant access.",
    };
  }

  redirect("/admin/login");
}

export async function signOut() {
  const supabase = await createSupabaseClient({ writable: true });
  if (supabase) {
    const { error } = await supabase.auth.signOut({ scope: "local" });
    if (error) throw new Error("Unable to sign out. Please try again.");
  }
  redirect("/admin/login");
}

export async function saveSlide(id, _state, formData) {
  const { supabase, error: staffError } = await getStaffClient();
  if (staffError) return { error: staffError };

  if (id !== null && (typeof id !== "string" || !slideIdPattern.test(id))) {
    return { error: "Select a valid slide to edit." };
  }

  const image = formData.get("image");
  const hasImage = image instanceof File && image.size > 0;
  const caption = String(formData.get("caption") ?? "").trim();
  const position = Number(formData.get("position"));
  if (caption.length > 200 || !Number.isInteger(position) || position < 0 || position > 2147483647) {
    return { error: "Enter a valid display order and a caption of up to 200 characters." };
  }
  if (!id && !hasImage) return { error: "Choose an image for this slide." };

  const slide = { caption, position, published: formData.has("published") };
  if (hasImage) {
    const extension = imageExtensions.get(image.type);
    if (!extension || image.size > 5 * 1024 * 1024) {
      return { error: "Choose a JPG, PNG, WebP, or AVIF image up to 5 MB." };
    }

    const storage = supabase.storage.from("slide-images");
    const path = `${crypto.randomUUID()}.${extension}`;
    const { error } = await storage.upload(path, image, { contentType: image.type });
    if (error) return { error: "Image upload failed. Check the slide image bucket and try again." };
    slide.image_url = storage.getPublicUrl(path).data.publicUrl;
  }

  // shortcut: uploaded files are retained until Storage cleanup is introduced.
  const slides = supabase.from("slides");
  const query = id ? slides.update(slide).eq("id", id) : slides.insert(slide);
  const { error } = await query.select("id").single();
  if (error) return { error: "Unable to save this slide. Check the Supabase setup and try again." };

  revalidatePath("/admin/slides");
  return { saved: true };
}

export async function deleteSlide(id) {
  const { supabase, error: staffError } = await getStaffClient();
  if (staffError) return { error: staffError };

  if (typeof id !== "string" || !slideIdPattern.test(id)) {
    return { error: "Select a valid slide to delete." };
  }

  const { data, error } = await supabase.from("slides").delete().eq("id", id).select("id").maybeSingle();
  if (error || !data) return { error: "Unable to delete this slide. Refresh the list and try again." };

  revalidatePath("/admin/slides");
  return { deleted: true };
}
