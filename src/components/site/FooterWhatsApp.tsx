"use client";

import { usePathname } from "next/navigation";
import { messageForPath, type SiteMessages } from "@/lib/whatsapp-messages";
import { WhatsAppLink } from "./WhatsAppLink";

/** WhatsApp do rodapé: a mensagem acompanha a frente da página em que a pessoa está. */
export function FooterWhatsApp({ number, messages, className }: { number: string; messages: SiteMessages; className?: string }) {
  const { message, place } = messageForPath(usePathname() || "/", messages);
  return (
    <WhatsAppLink number={number} message={message} origin={place ? `rodape_${place}` : "rodape"} className={className}>
      WhatsApp
    </WhatsAppLink>
  );
}
