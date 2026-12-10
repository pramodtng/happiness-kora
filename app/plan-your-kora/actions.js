"use server";

import { createHash } from "node:crypto";
import { revalidatePath } from "next/cache";
import { getItineraries } from "@/lib/itineraries";
import { supabaseUrl } from "@/lib/supabase/config";
import { validateEnquiry } from "../../utils/enquiry.mjs";

export async function submitEnquiry(attemptId, _previousState, formData) {
  let tourIds = [];
  const selectedTour = formData.get("tour");
  if (typeof selectedTour === "string" && selectedTour.trim()) {
    const { itineraries, unavailable } = await getItineraries();
    if (unavailable)
      return {
        error: "We couldn’t verify the selected tour. Please try again.",
      };
    tourIds = itineraries.map(({ id }) => id);
  }
  const { data, error } = validateEnquiry(formData, tourIds);
  if (error) return { error };
  if (typeof attemptId !== "string" || !/^[a-f0-9-]{36}$/.test(attemptId))
    return { error: "Please reload the form and try again." };

  const submissionKey = createHash("sha256")
    .update(attemptId)
    .update(JSON.stringify(data))
    .digest("hex");

  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!secret || !supabaseUrl)
    return {
      error:
        "Online enquiries are unavailable at the moment. Please try again later.",
    };

  const { childrenCount, ...fields } = data;
  try {
    const endpoint = new URL("/rest/v1/travel_enquiries", supabaseUrl);
    endpoint.searchParams.set("on_conflict", "submission_key");
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        apikey: secret,
        "Content-Type": "application/json",
        Prefer: "resolution=ignore-duplicates,return=minimal",
      },
      body: JSON.stringify({
        ...fields,
        children_count: childrenCount,
        submission_key: submissionKey,
      }),
      redirect: "error",
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (response.ok) {
      revalidatePath("/admin/enquiries");
      return { success: true };
    }
    console.error("Supabase travel enquiry write failed", {
      status: response.status,
    });
  } catch {
    console.error("Supabase travel enquiry service could not be reached");
  }

  return {
    error: "We couldn’t confirm that your enquiry was saved. Please try again.",
  };
}
