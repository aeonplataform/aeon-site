import Link from "next/link";
import { CookiePreferencesButton } from "@/components/site/Consent";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import type { Settings } from "@/lib/types";

/** Rodapé do movimento, na paleta do 12 Vozes. */
export function Rodape({ settings }: { settings: Settings }) {
  return (
    <footer className="vz-rodape">
      <div className="wrap flex flex-col gap-8 py-14 text-sm md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-lg">Movimento 12 Vozes</p>
          <p className="mt-1">
            Uma iniciativa da <Link href="/" className="link-line">AEON Editora</Link>.
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-7 gap-y-3">
          <li>
            <WhatsAppLink number={settings.whatsapp} message="Olá! Gostaria de saber mais sobre o Movimento 12 Vozes." origin="rodape_12vozes" className="link-line">
              Contato
            </WhatsAppLink>
          </li>
          <li><Link href="/privacidade" className="link-line">Política de Privacidade</Link></li>
          <li><CookiePreferencesButton /></li>
        </ul>
      </div>
    </footer>
  );
}
