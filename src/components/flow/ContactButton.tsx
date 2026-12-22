"use client";

import { useEffect, useState } from "react";
import type { ProductKey } from "@/lib/products";
import { track } from "@/lib/track";
import { whatsappUrl } from "@/lib/whatsapp";

/** Conversa no WhatsApp. Se a pessoa acabou de enviar o formulário, o pedido entra na linha do tempo dela no CRM. */
export function ContactButton({
  product,
  number,
  message,
  place = "devolutiva",
  className = "btn btn-primary",
  children,
}: {
  product: ProductKey;
  number: string;
  message: string;
  place?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const [ref, setRef] = useState<string>();
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- dado disponível só no navegador
      setRef(sessionStorage.getItem(`aeon_envio_${product}`) || undefined);
    } catch {}
  }, [product]);
  const href = whatsappUrl(number, message);
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => track("contact_request", { section: place, ref_table: ref ? "site_leads" : undefined, ref_id: ref })}
    >
      {children}
    </a>
  );
}
