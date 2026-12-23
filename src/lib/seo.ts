import type { Metadata } from "next";
import { getSettings } from "./data";

/**
 * Título, descrição e cartão de compartilhamento de uma página.
 * O cartão herdado do layout traz o texto da página inicial, por isso cada página declara o seu.
 */
export async function pageMeta({
  title,
  absolute = false,
  description,
  path,
  image,
  index = true,
}: {
  title: string;
  /** Usa o título como está, sem acrescentar " | AEON". */
  absolute?: boolean;
  description: string;
  path: string;
  image?: string;
  index?: boolean;
}): Promise<Metadata> {
  const url = image ?? ((await getSettings()).og_image_url || "/og/aeon.jpg");
  const shared = absolute ? title : `${title} | AEON`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    ...(index ? {} : { robots: { index: false, follow: true } }),
    openGraph: { type: "website", locale: "pt_BR", siteName: "AEON", url: path, title: shared, description, images: [{ url, width: 1200, height: 630, alt: shared }] },
    twitter: { card: "summary_large_image", title: shared, description, images: [url] },
  };
}
