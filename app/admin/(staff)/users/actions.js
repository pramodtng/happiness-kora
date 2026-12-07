"use server";

import { revalidatePath } from "next/cache";
import { getUserAdmin } from "@/lib/supabase/user-admin";

export async function createUser(formData) {
  const { admin, error } = await getUserAdmin();
  if (error) return { error };

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
    password.length < 12 || password.length > 72) {
    return { error: "Enter a valid email and a password of 12 to 72 characters." };
  }

  const result = await admin.createUser({ email, password, email_confirm: true });
  if (result.error) return { error: result.error.message };
  revalidatePath("/admin/users");
  return { saved: true, message: `Account created. User ID: ${result.data.user.id}` };
}

async function getEditableUser(id) {
  const { admin, actorId, error } = await getUserAdmin();
  if (error) return { error };

  if (typeof id !== "string" || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) {
    return { error: "Enter a valid Supabase user ID." };
  }

  const result = await admin.getUserById(id);
  if (result.error) return { error: result.error.message };
  const user = result.data.user;
  if (!user || user.id === actorId || user.app_metadata?.manage_users === true) {
    return { error: "User Manager accounts are managed in Supabase." };
  }
  return { admin, user };
}

export async function updateUser(id, formData) {
  const { admin, user, error } = await getEditableUser(id);
  if (error) return { error };

  const email = String(formData.get("email") ?? "").trim();
  if ((!email && user.email) || (email && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254))) {
    return { error: "Enter a valid email address." };
  }

  const staff = formData.get("staff") === "on";
  const wasStaff = user.app_metadata?.role === "staff";
  const changes = {};
  if (email && email !== user.email) changes.email = email;
  if (staff !== wasStaff) changes.app_metadata = { role: staff ? "staff" : null };

  if (Object.keys(changes).length > 0) {
    const result = await admin.updateUserById(user.id, changes);
    if (result.error) return { error: result.error.message };
  }

  revalidatePath("/admin/users");
  return { saved: true, message: "User updated." };
}

export async function deleteUser(id) {
  const { admin, user, error } = await getEditableUser(id);
  if (error) return { error };

  const result = await admin.deleteUser(user.id);
  if (result.error) return { error: result.error.message };
  revalidatePath("/admin/users");
  return { deleted: true, message: "User deleted." };
}
