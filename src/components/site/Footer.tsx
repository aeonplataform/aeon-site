import Link from "next/link";
import { AREAS } from "@/lib/areas";
import type { Settings } from "@/lib/types";
import { CookiePreferencesButton } from "./Consent";
import { Logo } from "./Logo";
import { WhatsAppLink } from "./WhatsAppLink";

export function Footer({ settings }: { settings: Settings }) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-cream/80">
      <div className="wrap grid gap-14 py-20 md:grid-cols-12 md:py-24">
        <div className="md:col-span-4">
          <Logo light className="h-9 w-auto" />
          <p className="mt-7 max-w-sm font-display text-[1.41rem] leading-snug text-cream">
            Existem mensagens que nasceram para atravessar gerações.
          </p>
        </div>
        <nav aria-label="Rodapé" className="grid grid-cols-2 gap-10 text-sm md:col-span-5 lg:grid-cols-3 lg:gap-8">
          <ul className="space-y-1">
            <li><Link className="inline-block py-1.5 hover:text-cream" href="/sobre">Sobre a AEON</Link></li>
            <li><Link className="inline-block py-1.5 hover:text-cream" href="/metodo">Método AEON</Link></li>
            <li><Link className="inline-block py-1.5 hover:text-cream" href="/ecossistema">Ecossistema</Link></li>
            <li><Link className="inline-block py-1.5 hover:text-cream" href="/livros">Obras</Link></li>
            <li><Link className="inline-block py-1.5 hover:text-cream" href="/publique">Apresentar meu projeto</Link></li>
            <li><a className="inline-block py-1.5 hover:text-cream" href="/diagnostico">Diagnóstico AEON</a></li>
            <li><Link className="inline-block py-1.5 hover:text-cream" href="/contato">Contato</Link></li>
          </ul>
          <ul className="space-y-1">
            {AREAS.map((a) => (
              <li key={a.key}><Link className="inline-block py-1.5 hover:text-cream" href={a.path}>{a.name}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="space-y-1 text-sm md:col-span-3">
          <p className="eyebrow text-sand">Atendimento</p>
          <WhatsAppLink
            number={settings.whatsapp}
            message={settings.wa_msg_home}
            origin="rodape"
            className="block py-1.5 hover:text-cream"
          >
            WhatsApp
          </WhatsAppLink>
          {settings.instagram && (
            <a
              className="block py-1.5 hover:text-cream"
              href={`https://www.instagram.com/${settings.instagram.replace(/^@/, "")}/`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram @{settings.instagram.replace(/^@/, "")}
            </a>
          )}
          {settings.email && (
            <a className="block py-1.5 hover:text-cream" href={`mailto:${settings.email}`}>
              {settings.email}
            </a>
          )}
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="wrap flex flex-col gap-3 py-6 text-xs text-cream/75 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {settings.legal_name || "AEON"}
            {settings.cnpj ? ` · CNPJ ${settings.cnpj}` : ""}
          </p>
          <div className="flex gap-6">
            <Link href="/privacidade" className="link-line">
              Política de Privacidade
            </Link>
            <CookiePreferencesButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
