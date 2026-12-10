"use client";

import { usePathname } from "next/navigation";
import { WhatsAppLink } from "./WhatsAppLink";

type Props = { number: string; messages: { home: string; publicacao: string; coautoria: string } };

export function WhatsAppFloat({ number, messages }: Props) {
  const pathname = usePathname() || "/";
  const [message, origin] = pathname.startsWith("/coautoria")
    ? [messages.coautoria, "flutuante_coautoria"]
    : pathname.startsWith("/publique")
      ? [messages.publicacao, "flutuante_publique"]
      : [messages.home, "flutuante"];

  return (
    <WhatsAppLink
      number={number}
      message={message}
      origin={origin}
      ariaLabel="Conversar com a AEON pelo WhatsApp"
      className="group fixed right-4 bottom-4 z-40 flex h-13 items-center gap-3 rounded-full border border-ink/10 bg-cream/95 pr-5 pl-3.5 text-ink shadow-[0_10px_30px_-12px_rgba(23,60,86,0.45)] backdrop-blur transition-colors duration-300 hover:bg-ink hover:text-cream md:right-7 md:bottom-7"
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span className="text-[0.72rem] font-semibold tracking-[0.14em] uppercase">Conversar</span>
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
