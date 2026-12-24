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
  withTopic,
  place = "devolutiva",
  className = "btn btn-primary",
  children,
}: {
  product: ProductKey;
  number: string;
  message: string;
  /** Acrescenta a modalidade ou o serviço que a pessoa escolheu no formulário enviado neste navegador. */
  withTopic?: boolean;
  place?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const [ref, setRef] = useState<string>();
  const [topic, setTopic] = useState("");
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- dado disponível só no navegador
      setRef(sessionStorage.getItem(`aeon_envio_${product}`) || undefined);
      if (withTopic) setTopic(sessionStorage.getItem(`aeon_assunto_${product}`) || "");
    } catch {}
  }, [product, withTopic]);
  const href = whatsappUrl(number, topic ? `${message} ${topic}` : message);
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
