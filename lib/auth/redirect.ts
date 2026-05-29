import type { User } from "@supabase/supabase-js";

export async function getPostLoginPath(user: User) {
  const res = await fetch(`/api/profile?userId=${user.id}`);
  const profile = res.ok ? await res.json() : null;
  return profile?.role === "admin" ? "/admin/exams" : "/chat";
}
