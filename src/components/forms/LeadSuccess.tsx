"use client";

import { useEffect, useRef } from "react";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { track } from "@/lib/track";

export function LeadSuccess({
  event,
  title,
  text,
  whatsapp,
  message,
  origin,
  leadRef,
}: {
  event: string;
  title: string;
  text: string;
  whatsapp: string;
  message: string;
  origin: string;
  leadRef?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    track(event);
    ref.current?.focus();
    ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [event]);
  return (
    <div ref={ref} tabIndex={-1} role="status" className="border border-ink/15 bg-cream p-8 outline-none md:p-12">
      <p className="eyebrow">Recebido</p>
      <h3 className="display mt-5 text-[1.94rem] leading-tight">{title}</h3>
      <p className="mt-5 max-w-lg text-muted">{text}</p>
      <WhatsAppLink number={whatsapp} message={message} origin={origin} leadRef={leadRef} className="btn btn-primary mt-8">
        Conversar com a equipe da AEON
      </WhatsAppLink>
    </div>
  );
}
