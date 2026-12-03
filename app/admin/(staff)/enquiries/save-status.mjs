import { enquiryStatuses } from "./statuses.js";

export async function saveEnquiryStatus(supabase, id, previousStatus, status) {
  if (
    typeof id !== "string" ||
    !/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(id) ||
    typeof status !== "string" ||
    !Object.hasOwn(enquiryStatuses, status) ||
    typeof previousStatus !== "string" ||
    !Object.hasOwn(enquiryStatuses, previousStatus)
  ) {
    return { error: "Choose a valid enquiry status." };
  }

  const { data, error } = await supabase
    .from("travel_enquiries")
    .update({ status })
    .eq("id", id)
    .eq("status", previousStatus)
    .select("id")
    .maybeSingle();
  if (error) {
    console.error("Admin enquiry status update failed", { code: error.code });
    return { error: "Could not save the status. Try again." };
  }
  if (!data)
    return {
      error: "The enquiry changed. Reload the inbox before trying again.",
    };

  return { saved: true };
}
