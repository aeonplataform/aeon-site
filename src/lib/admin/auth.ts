import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type StaffRole = "admin" | "comercial" | "marketing" | "editorial";

export async function requireStaff(opts: { leads?: boolean } = {}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: role } = await supabase.rpc("site_role");
  const r = role as StaffRole | null;
  if (!r || !["admin", "comercial", "marketing", "editorial"].includes(r)) redirect("/admin/login?erro=acesso");
  if (opts.leads && !["admin", "comercial"].includes(r)) redirect("/admin?erro=leads");
  return { supabase, user, role: r };
}

export function canSeeLeads(role: StaffRole) {
  return role === "admin" || role === "comercial";
}
