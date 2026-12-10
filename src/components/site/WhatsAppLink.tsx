"use client";

import { track } from "@/lib/track";
import { whatsappUrl } from "@/lib/whatsapp";

type Props = {
  number: string;
  message: string;
  origin: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
};

export function WhatsAppLink({ number, message, origin, className, children, ariaLabel }: Props) {
  const href = whatsappUrl(number, message);
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      onClick={() => track("whatsapp_click", { origin })}
    >
      {children}
    </a>
  );
}
