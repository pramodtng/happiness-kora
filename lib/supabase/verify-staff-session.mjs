import { isStaff } from "./config.js";

export async function verifyStaffSession(auth) {
  const { data, error } = await auth.getUser();
  if (error || !isStaff(data.user))
    return { error: "Staff access is required." };

  const { data: session, error: claimsError } = await auth.getClaims();
  if (claimsError || session?.claims.aal !== "aal2") {
    return { error: "Verify your authenticator code to continue." };
  }

  return { user: data.user };
}
