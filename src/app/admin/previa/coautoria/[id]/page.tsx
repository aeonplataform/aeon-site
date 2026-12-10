import { notFound } from "next/navigation";
import { CoauthorshipLanding } from "@/components/site/CoauthorshipLanding";
import { requireStaff } from "@/lib/admin/auth";
import { getSettings } from "@/lib/data";
import type { Coauthorship } from "@/lib/types";

export const dynamic = "force-dynamic";

/** Prévia da página de coautoria, visível só para a equipe logada, mesmo com o projeto oculto. */
export default async function PreviaCoautoria({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireStaff();
  const [{ data }, settings] = await Promise.all([
    supabase.from("site_coauthorship_projects").select("*").eq("id", id).maybeSingle(),
    getSettings(),
  ]);
  if (!data) notFound();
  return (
    <>
      <div className="sticky top-0 z-50 bg-brown px-5 py-2 text-center text-sm text-cream">
        Prévia interna. {(data as Coauthorship).published ? "Esta página está publicada." : "Esta página está oculta do público."}
      </div>
      <CoauthorshipLanding project={data as Coauthorship} settings={settings} />
    </>
  );
}
