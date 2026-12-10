export function whatsappUrl(number: string, message: string) {
  const digits = (number || "").replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Número de lead para link do WhatsApp: acrescenta 55 quando a pessoa informou só DDD + número. */
export function leadWhatsapp(raw: string | null) {
  const d = (raw || "").replace(/\D/g, "");
  if (!d) return null;
  return d.length <= 11 ? `55${d}` : d;
}
