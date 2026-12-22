import { SUPABASE_KEY, SUPABASE_URL } from "@/lib/env";
import type { UploadedFile } from "@/lib/flows/types";
import type { ProductKey } from "@/lib/products";

export const ACCEPT = "image/jpeg,image/png,image/webp";
export const MAX_FILE_MB = 15;

/** Reduz a imagem e regrava em JPEG, o que também remove localização e outros dados embutidos na foto. */
async function shrink(file: File): Promise<Blob> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    // Capturas de tela são altas e estreitas: limita a largura e a altura separadamente para manter o texto legível.
    const scale = Math.min(1, 1400 / img.naturalWidth, 3000 / img.naturalHeight);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("canvas");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/jpeg", 0.85));
    if (!blob) throw new Error("canvas");
    return blob;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Envia as imagens para o espaço privado e devolve os caminhos que acompanham o formulário. */
export async function uploadFiles(product: ProductKey, files: File[]): Promise<UploadedFile[]> {
  if (!files.length) return [];
  const blobs = await Promise.all(files.map(shrink));
  const r = await fetch("/api/formulario/arquivos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ product, count: files.length }),
  });
  const { ticket } = (await r.json()) as { ticket?: string };
  if (!r.ok || !ticket) throw new Error("ticket");
  return Promise.all(
    blobs.map(async (blob, i) => {
      const path = `${ticket}/${i + 1}.jpg`;
      const up = await fetch(`${SUPABASE_URL}/storage/v1/object/site-lead-files/${path}`, {
        method: "POST",
        headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "image/jpeg", "x-upsert": "false" },
        body: blob,
      });
      if (!up.ok) throw new Error("upload");
      return { path, name: files[i].name.slice(0, 160) };
    }),
  );
}
