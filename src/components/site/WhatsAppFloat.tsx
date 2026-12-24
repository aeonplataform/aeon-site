"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { productFromPath } from "@/lib/products";
import { messageForPath, type SiteMessages } from "@/lib/whatsapp-messages";
import { WhatsAppLink } from "./WhatsAppLink";

type Props = { number: string; messages: SiteMessages };

/**
 * Botão flutuante discreto. Só aparece depois da primeira dobra e se recolhe
 * quando a tela já mostra outro convite para o WhatsApp (marcado com data-wa-zone),
 * para nunca cobrir textos, imagens ou botões. Nas frentes, fica só na página de venda: formulário e devolutiva têm o próprio convite.
 */
export function WhatsAppFloat({ number, messages }: Props) {
  const pathname = usePathname() || "/";
  const [visible, setVisible] = useState(false);
  const { message, place } = messageForPath(pathname, messages);
  const product = productFromPath(pathname);
  const front = !!product;
  const off = !!product && pathname !== product.path;

  useEffect(() => {
    if (off) return;
    const zones = new Set<Element>();
    let past = false;
    const update = () => setVisible(past && zones.size === 0);
    const onScroll = () => {
      const next = window.scrollY > window.innerHeight * 0.75;
      if (next !== past) {
        past = next;
        update();
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? zones.add(e.target) : zones.delete(e.target)));
        update();
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    // Nas frentes, também dá lugar às chamadas da página: o formulário é o caminho principal.
    const zonesOf = front ? "[data-wa-zone], main .btn, main .vz-btn, main .st-conversar, footer" : "[data-wa-zone], footer";
    document.querySelectorAll(zonesOf).forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [pathname, front, off]);

  if (off) return null;
  return (
    <WhatsAppLink
      number={number}
      message={message}
      origin={place ? `flutuante_${place}` : "flutuante"}
      ariaLabel="Conversar com a AEON pelo WhatsApp"
      hidden={!visible}
      className={`group fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex h-12 w-12 items-center justify-center rounded-full text-cream shadow-[0_14px_34px_-14px_rgba(23,60,86,0.65)] ring-1 ring-cream/25 transition-[opacity,transform,background-color] duration-500 md:right-6 md:bottom-6 md:h-13 md:w-13 ${product?.key === "12vozes" ? "bg-[#2a1021] hover:bg-[#4a1d3a]" : "bg-ink hover:bg-deep"} ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span className="pointer-events-none absolute right-full mr-3 hidden rounded-full bg-ink px-3 py-1.5 text-[0.68rem] font-semibold tracking-[0.14em] whitespace-nowrap uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block">
        Conversar
      </span>
    </WhatsAppLink>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.46 9.48-9.46 2.53 0 4.9.99 6.69 2.78a9.4 9.4 0 0 1 2.77 6.69c0 5.22-4.25 9.46-9.46 9.46zm8.05-17.51A11.3 11.3 0 0 0 12.04.66C5.77.66.66 5.76.66 12.03c0 2 .52 3.96 1.52 5.69L.57 23.6l6.02-1.58a11.36 11.36 0 0 0 5.44 1.39h.01c6.27 0 11.37-5.1 11.38-11.37 0-3.04-1.18-5.9-3.33-8.05z" />
    </svg>
  );
}
