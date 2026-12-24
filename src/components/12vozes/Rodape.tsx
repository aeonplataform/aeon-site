import Link from "next/link";
import { CookiePreferencesButton } from "@/components/site/Consent";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import type { Settings } from "@/lib/types";
import { WA_PRODUCT } from "@/lib/whatsapp-messages";

const LINK = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";

/** Rodapé do movimento, na paleta do 12 Vozes. */
export function Rodape({ settings }: { settings: Settings }) {
  const instagram = settings.instagram?.replace(/^@/, "");
  return (
    <footer className="vz-rodape bg-[#2a1021] text-[#dccbd2]">
      <div className="wrap py-14 md:py-20">
        <p className="vz-title text-[1.9rem] text-[#f8f1e8] md:text-[2.4rem]">Movimento 12 Vozes</p>
        <p className="mt-3 text-[0.98rem]">Uma iniciativa da AEON Editora.</p>
        <nav aria-label="Rodapé" className="mt-9 border-t border-[#d8bd94]/30 pt-5 text-[0.9rem]">
          <ul className="grid grid-cols-2 gap-x-7 sm:flex sm:flex-wrap">
            <li>
              <WhatsAppLink number={settings.whatsapp} message={WA_PRODUCT["12vozes"]} origin="rodape_12vozes" className={LINK}>
                Contato
              </WhatsAppLink>
            </li>
            {instagram && (
              <li>
                <a className={LINK} href={`https://www.instagram.com/${instagram}/`} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
            )}
            <li>
              <Link href="/" className={LINK}>
                Conhecer a AEON
              </Link>
            </li>
            <li>
              <Link href="/privacidade" className={LINK}>
                Política de Privacidade
              </Link>
            </li>
            <li className="flex min-h-11 items-center">
              <CookiePreferencesButton />
            </li>
          </ul>
        </nav>
        <p className="mt-6 text-[0.8rem]">
          © {new Date().getFullYear()} {settings.legal_name || "AEON"}
          {settings.cnpj ? ` · CNPJ ${settings.cnpj}` : ""}
        </p>
      </div>
    </footer>
  );
}
