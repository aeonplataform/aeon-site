"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { FRONTS } from "@/lib/content";
import { SITE_URL } from "@/lib/env";
import { slugify } from "@/lib/slug";
import { createClient } from "@/lib/supabase/server";
import { requireStaff } from "./auth";

export type ActionState = { ok?: boolean; error?: string; message?: string };

const str = (f: FormData, k: string) => {
  const v = f.get(k);
  return typeof v === "string" && v.trim() ? v.trim() : null;
};
const bool = (f: FormData, k: string) => f.get(k) === "on" || f.get(k) === "true";
const int = (f: FormData, k: string) => {
  const v = str(f, k);
  const n = v ? Number.parseInt(v, 10) : NaN;
  return Number.isFinite(n) ? n : null;
};
const json = <T,>(f: FormData, k: string, fallback: T): T => {
  try {
    return JSON.parse(String(f.get(k) ?? "")) as T;
  } catch {
    return fallback;
  }
};

function refreshSite() {
  revalidatePath("/", "layout");
}

function friendly(error: { message: string; code?: string }) {
  if (error.code === "23505") return "Já existe um registro com este endereço (slug). Escolha outro.";
  if (error.code === "42501" || /row-level security/i.test(error.message)) return "Sua conta não tem permissão para esta ação.";
  return `Não foi possível salvar: ${error.message}`;
}

/* ---------- Autenticação ---------- */

export async function signIn(_: ActionState, form: FormData): Promise<ActionState> {
  const email = str(form, "email");
  const password = str(form, "password");
  if (!email || !password) return { error: "Informe e-mail e senha." };
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "E-mail ou senha incorretos." };
  const { data: role } = await supabase.rpc("site_role");
  if (!role) {
    await supabase.auth.signOut();
    return { error: "Esta conta não tem acesso ao painel do site. Peça a uma administradora para liberar." };
  }
  const back = str(form, "voltar");
  redirect(back && back.startsWith("/admin") ? back : "/admin");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function requestPasswordReset(_: ActionState, form: FormData): Promise<ActionState> {
  const email = str(form, "email");
  if (!email) return { error: "Informe seu e-mail." };
  const supabase = await createClient();
  const h = await headers();
  const origin = h.get("origin") || SITE_URL;
  await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/admin/auth/callback?next=/admin/redefinir-senha` });
  return { ok: true, message: "Se o e-mail estiver cadastrado, você receberá um link para criar uma nova senha." };
}

export async function updatePassword(_: ActionState, form: FormData): Promise<ActionState> {
  const password = str(form, "password");
  if (!password || password.length < 10) return { error: "Use pelo menos 10 caracteres." };
  if (password !== str(form, "confirm")) return { error: "As senhas não conferem." };
  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: "Não foi possível atualizar a senha. Peça um novo link." };
  redirect("/admin");
}

/* ---------- Livros ---------- */

export async function saveBook(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await requireStaff();
  const id = str(form, "id");
  const title = str(form, "title");
  if (!title) return { error: "Informe o título." };
  const row = {
    title,
    slug: str(form, "slug") ? slugify(str(form, "slug")!) : slugify(title),
    subtitle: str(form, "subtitle"),
    category: str(form, "category"),
    synopsis: str(form, "synopsis"),
    cover_url: str(form, "cover_url"),
    portrait_url: str(form, "portrait_url"),
    portrait_alt: str(form, "portrait_alt"),
    portrait_focus: str(form, "portrait_focus"),
    gallery: json<string[]>(form, "gallery", []).filter(Boolean),
    story: str(form, "story"),
    process: str(form, "process"),
    design_notes: str(form, "design_notes"),
    interior: json<string[]>(form, "interior", []).filter(Boolean),
    backstage: json<string[]>(form, "backstage", []).filter(Boolean),
    launch: json<string[]>(form, "launch", []).filter(Boolean),
    videos: json<{ url: string; poster?: string; caption?: string }[]>(form, "videos", []).filter((x) => x && x.url),
    purchase_url: str(form, "purchase_url"),
    status: str(form, "status"),
    featured: bool(form, "featured"),
    published: bool(form, "published"),
    release_date: str(form, "release_date"),
    sort: int(form, "sort") ?? 0,
  };
  const res = id
    ? await supabase.from("site_books").update(row).eq("id", id).select("id").single()
    : await supabase.from("site_books").insert(row).select("id").single();
  if (res.error) return { error: friendly(res.error) };
  const bookId = res.data.id as string;

  const authorIds = form.getAll("authors").map(String).filter(Boolean);
  await supabase.from("site_book_authors").delete().eq("book_id", bookId);
  if (authorIds.length) {
    const { error } = await supabase.from("site_book_authors").insert(authorIds.map((author_id) => ({ book_id: bookId, author_id })));
    if (error) return { error: friendly(error) };
  }
  refreshSite();
  if (!id) redirect(`/admin/livros/${bookId}?salvo=1`);
  return { ok: true, message: "Obra salva." };
}

export async function deleteBook(id: string) {
  const { supabase } = await requireStaff();
  await supabase.from("site_books").delete().eq("id", id);
  refreshSite();
  redirect("/admin/livros");
}

/* ---------- Autoras ---------- */

export async function saveAuthor(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await requireStaff();
  const id = str(form, "id");
  const name = str(form, "name");
  if (!name) return { error: "Informe o nome." };
  const row = {
    name,
    slug: slugify(str(form, "slug") || name),
    bio: str(form, "bio"),
    photo_url: str(form, "photo_url"),
    instagram: str(form, "instagram"),
    published: bool(form, "published"),
    sort: int(form, "sort") ?? 0,
  };
  const res = id
    ? await supabase.from("site_authors").update(row).eq("id", id).select("id").single()
    : await supabase.from("site_authors").insert(row).select("id").single();
  if (res.error) return { error: friendly(res.error) };
  refreshSite();
  if (!id) redirect(`/admin/autoras/${res.data.id}?salvo=1`);
  return { ok: true, message: "Autora salva." };
}

export async function deleteAuthor(id: string) {
  const { supabase } = await requireStaff();
  await supabase.from("site_authors").delete().eq("id", id);
  refreshSite();
  redirect("/admin/autoras");
}

/* ---------- Histórias reais ---------- */

export async function saveTestimonial(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await requireStaff();
  const id = str(form, "id");
  const author_name = str(form, "author_name");
  if (!author_name) return { error: "Informe o nome da autora." };
  const row = {
    kind: str(form, "kind") || "depoimento",
    author_name,
    author_role: str(form, "author_role"),
    quote: str(form, "quote"),
    video_url: str(form, "video_url"),
    image_url: str(form, "image_url"),
    poster_url: str(form, "poster_url"),
    book_id: str(form, "book_id"),
    published: bool(form, "published"),
    sort: int(form, "sort") ?? 0,
  };
  if (!row.quote && !row.video_url && !row.image_url) return { error: "Inclua um texto, um vídeo ou uma foto." };
  const res = id
    ? await supabase.from("site_testimonials").update(row).eq("id", id).select("id").single()
    : await supabase.from("site_testimonials").insert(row).select("id").single();
  if (res.error) return { error: friendly(res.error) };
  refreshSite();
  if (!id) redirect(`/admin/historias/${res.data.id}?salvo=1`);
  return { ok: true, message: "Registro salvo." };
}

export async function deleteTestimonial(id: string) {
  const { supabase } = await requireStaff();
  await supabase.from("site_testimonials").delete().eq("id", id);
  refreshSite();
  redirect("/admin/historias");
}

/* ---------- Coautoria ---------- */

export async function saveCoauthorship(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await requireStaff();
  const id = str(form, "id");
  const slugSource = str(form, "slug") || str(form, "book_title");
  if (!slugSource) return { error: "Informe o endereço da página (slug) ou o nome do livro." };
  const isCurrent = bool(form, "is_current");
  const row = {
    slug: slugify(slugSource),
    is_current: isCurrent,
    published: bool(form, "published"),
    registrations_open: bool(form, "registrations_open"),
    book_title: str(form, "book_title"),
    hero_title: str(form, "hero_title"),
    hero_subtitle: str(form, "hero_subtitle"),
    description: str(form, "description"),
    theme: str(form, "theme"),
    purpose: str(form, "purpose"),
    audience: str(form, "audience"),
    editorial_vision: str(form, "editorial_vision"),
    coauthor_count: int(form, "coauthor_count"),
    launch_forecast: str(form, "launch_forecast"),
    schedule: json<{ label: string; date: string }[]>(form, "schedule", []).filter((s) => s.label || s.date),
    included: json<{ text: string; confirmed: boolean }[]>(form, "included", []).filter((s) => s.text),
    show_investment: bool(form, "show_investment"),
    price_full: str(form, "price_full"),
    payment_terms: str(form, "payment_terms"),
    installments: str(form, "installments"),
    spots: str(form, "spots"),
    registration_deadline: str(form, "registration_deadline"),
    payment_url: str(form, "payment_url"),
    contract_terms: str(form, "contract_terms"),
    cover_url: str(form, "cover_url"),
    accent_color: str(form, "accent_color"),
  };
  if (isCurrent) {
    // Só um projeto aparece em /coautoria por vez.
    let q = supabase.from("site_coauthorship_projects").update({ is_current: false }).eq("is_current", true);
    if (id) q = q.neq("id", id);
    await q;
  }
  const res = id
    ? await supabase.from("site_coauthorship_projects").update(row).eq("id", id).select("id").single()
    : await supabase.from("site_coauthorship_projects").insert(row).select("id").single();
  if (res.error) return { error: friendly(res.error) };
  refreshSite();
  if (!id) redirect(`/admin/coautoria/${res.data.id}?salvo=1`);
  return { ok: true, message: "Projeto salvo." };
}

export async function deleteCoauthorship(id: string) {
  const { supabase } = await requireStaff();
  await supabase.from("site_coauthorship_projects").delete().eq("id", id);
  refreshSite();
  redirect("/admin/coautoria");
}

/* ---------- Configurações ---------- */

const SETTING_KEYS = [
  "whatsapp",
  "instagram",
  "email",
  "company_name",
  "legal_name",
  "cnpj",
  "founder_name",
  "founder_bio",
  "founder_photo_url",
  "cofounder_name",
  "cofounder_bio",
  "cofounder_photo_url",
  "founders_photo_url",
  "founder_video_url",
  "hero_image_url",
  "seo_title",
  "seo_description",
  "og_image_url",
  "ga_id",
  "meta_pixel_id",
  "gtm_id",
  "google_ads_id",
  "google_ads_label",
  "wa_msg_home",
  "wa_msg_publicacao",
  "wa_msg_coautoria",
] as const;

export async function saveSettings(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await requireStaff();
  const data: Record<string, unknown> = {};
  for (const k of SETTING_KEYS) data[k] = str(form, k) ?? "";
  data.whatsapp = String(data.whatsapp).replace(/\D/g, "");
  data.instagram = String(data.instagram).replace(/^@/, "").replace(/.*instagram\.com\//, "").replace(/\/.*/, "");
  data.home_strip = json<string[]>(form, "home_strip", []).filter(Boolean);
  data.faq = json<{ q: string; a: string }[]>(form, "faq", []).filter((x) => x.q && x.a);
  const fronts: Record<string, string> = {};
  for (const f of FRONTS) {
    const v = str(form, `front_${f.key}`);
    if (v && ["disponivel", "em_breve", "oculto"].includes(v)) fronts[f.key] = v;
  }
  data.fronts = fronts;
  if (data.ga_id && !/^G-[A-Z0-9]+$/.test(String(data.ga_id))) return { error: "O ID do Google Analytics deve ter o formato G-XXXXXXX." };
  if (data.meta_pixel_id && !/^\d{6,20}$/.test(String(data.meta_pixel_id))) return { error: "O ID do Meta Pixel deve conter apenas números." };
  if (data.gtm_id && !/^GTM-[A-Z0-9]+$/.test(String(data.gtm_id))) return { error: "O ID do Google Tag Manager deve ter o formato GTM-XXXXXXX." };
  if (data.google_ads_id && !/^AW-\d{6,15}$/.test(String(data.google_ads_id))) return { error: "O ID do Google Ads deve ter o formato AW-000000000." };
  if (data.google_ads_label && !/^[A-Za-z0-9_-]{4,40}$/.test(String(data.google_ads_label))) return { error: "O rótulo de conversão do Google Ads parece inválido." };
  const { error } = await supabase.from("site_settings").upsert({ id: 1, data });
  if (error) return { error: friendly(error) };
  refreshSite();
  return { ok: true, message: "Configurações salvas. O site é atualizado em até um minuto." };
}

/* ---------- Leads ---------- */

export async function updateLead(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await requireStaff({ leads: true });
  const id = str(form, "id");
  if (!id) return { error: "Lead inválido." };
  const { error } = await supabase
    .from("site_leads")
    .update({ status: str(form, "status") || "novo", notes: str(form, "notes") })
    .eq("id", id);
  if (error) return { error: friendly(error) };
  revalidatePath("/admin/leads");
  return { ok: true, message: "Atualizado." };
}

export async function deleteLead(id: string) {
  const { supabase } = await requireStaff({ leads: true });
  await supabase.from("site_leads").delete().eq("id", id);
  revalidatePath("/admin/leads");
  redirect("/admin/leads");
}
