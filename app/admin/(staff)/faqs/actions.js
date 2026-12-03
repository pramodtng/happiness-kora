"use server";

import { revalidatePath } from "next/cache";
import { getStaffClient } from "@/lib/supabase/staff";

export async function saveFaq(mode, id, formData) {
  const { supabase, error: staffError } = await getStaffClient();
  if (staffError) return { error: staffError };
  if (
    !["add", "edit", "delete"].includes(mode) ||
    (mode !== "add" &&
      (typeof id !== "string" ||
        !/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(id)))
  ) {
    return { error: "Select a valid FAQ." };
  }

  const faqs = supabase.from("faqs");
  let query;
  if (mode === "delete") {
    query = faqs.delete().eq("id", id);
  } else {
    const question = formData.get("question");
    const answer = formData.get("answer");
    if (
      typeof question !== "string" ||
      !question.trim() ||
      typeof answer !== "string" ||
      !answer.trim()
    ) {
      return { error: "Enter both a question and an answer." };
    }
    const faq = {
      question: question.trim(),
      answer: answer.trim(),
      published: formData.has("published"),
    };
    query = mode === "add" ? faqs.insert(faq) : faqs.update(faq).eq("id", id);
  }

  const { error } = await query.select("id").single();
  if (error)
    return {
      error: "Could not save the change. Refresh the list and try again.",
    };
  revalidatePath("/admin/faqs");
  revalidatePath("/");
  return { saved: true };
}
