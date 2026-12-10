import Link from "next/link";
import { AdminNav } from "@/components/admin/AdminNav";
import { Logo } from "@/components/site/Logo";
import { signOut } from "@/lib/admin/actions";
import { canSeeLeads, requireStaff } from "@/lib/admin/auth";

export const dynamic = "force-dynamic";

export default async function Painel({ children }: { children: React.ReactNode }) {
  const { user, role } = await requireStaff();
  const items = [
    { href: "/admin", label: "Visão geral" },
    ...(canSeeLeads(role) ? [{ href: "/admin/leads", label: "Leads" }] : []),
    { href: "/admin/livros", label: "Livros" },
    { href: "/admin/autoras", label: "Autoras" },
    { href: "/admin/historias", label: "Histórias reais" },
    { href: "/admin/coautoria", label: "Coautoria" },
    { href: "/admin/configuracoes", label: "Configurações" },
  ];
  return (
    <div className="lg:grid lg:min-h-svh lg:grid-cols-[250px_1fr]">
      <aside className="border-b border-line bg-cream lg:sticky lg:top-0 lg:h-svh lg:border-r lg:border-b-0">
        <div className="flex items-center justify-between px-5 py-5 lg:block lg:px-7 lg:py-8">
          <Link href="/admin" aria-label="Painel">
            <Logo className="h-7 w-auto" />
          </Link>
          <p className="hidden text-xs text-muted lg:mt-2 lg:block">Painel do site</p>
        </div>
        <AdminNav items={items} />
        <div className="hidden px-7 pt-8 text-xs text-muted lg:block">
          <p className="truncate">{user.email}</p>
          <p className="capitalize">{role}</p>
          <div className="mt-4 flex gap-4">
            <Link href="/" target="_blank" className="underline">Ver site</Link>
            <form action={signOut}>
              <button type="submit" className="underline">Sair</button>
            </form>
          </div>
        </div>
      </aside>
      <div className="min-w-0 px-5 py-8 md:px-10 md:py-12">
        {children}
        <div className="mt-16 flex gap-4 text-xs text-muted lg:hidden">
          <span className="truncate">{user.email}</span>
          <form action={signOut}>
            <button type="submit" className="underline">Sair</button>
          </form>
        </div>
      </div>
    </div>
  );
}
