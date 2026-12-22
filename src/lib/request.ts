import "server-only";
import { createHash } from "node:crypto";

/** Identificador técnico cifrado (IP + navegador + segredo), usado só para limitar envios abusivos. */
export function clientFingerprint(h: Headers) {
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim();
  return createHash("sha256")
    .update(`${ip}|${h.get("user-agent") || ""}|${process.env.LEAD_SALT || "aeon"}`)
    .digest("hex")
    .slice(0, 40);
}

/** Formulários só aceitam envio feito pelo próprio site. */
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === (req.headers.get("x-forwarded-host") || req.headers.get("host"));
  } catch {
    return false;
  }
}

export async function readJson(req: Request, max: number): Promise<Record<string, unknown> | null> {
  const raw = await req.text();
  if (raw.length > max) return null;
  try {
    const v = JSON.parse(raw);
    return v && typeof v === "object" && !Array.isArray(v) ? v : null;
  } catch {
    return null;
  }
}

export const noStore = { "Cache-Control": "no-store" };
