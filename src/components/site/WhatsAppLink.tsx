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
  hidden?: boolean;
};

export function WhatsAppLink({ number, message, origin, className, children, ariaLabel, hidden }: Props) {
  const href = whatsappUrl(number, message);
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      onClick={() => track("whatsapp_click", { origin })}
    >
      {children}
    </a>
  );
}
