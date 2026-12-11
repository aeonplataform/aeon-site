"use client";

import { useEffect, useState } from "react";
import { liveLinks, mergeBioPage, type BioLink, type BioPage } from "@/lib/bio";
import { BioView } from "./BioView";

/** Painéis que podem enviar conteúdo para a prévia. */
const ALLOWED = [/^https:\/\/gestao\.aeonplataform\.com\.br$/, /^https:\/\/[a-z0-9-]+\.vercel\.app$/, /^http:\/\/localhost(:\d+)?$/];

type Msg = { type: "aeon-bio-preview"; page?: unknown; links?: BioLink[]; at?: string };

export function BioPreview(props: { initialPage: BioPage; initialLinks: BioLink[]; whatsapp: string; instagram: string }) {
  const [page, setPage] = useState(props.initialPage);
  const [links, setLinks] = useState(() => liveLinks(props.initialLinks));
  const [key, setKey] = useState(0);

  useEffect(() => {
    const onMessage = (e: MessageEvent<Msg>) => {
      if (!ALLOWED.some((re) => re.test(e.origin)) || e.data?.type !== "aeon-bio-preview") return;
      if (e.data.page) setPage(mergeBioPage(e.data.page));
      if (Array.isArray(e.data.links)) setLinks(liveLinks(e.data.links, e.data.at ? new Date(e.data.at) : new Date()));
      setKey((k) => k + 1);
    };
    window.addEventListener("message", onMessage);
    // os links da prévia não navegam: o painel é o lugar de testar destinos
    const block = (e: MouseEvent) => {
      if ((e.target as HTMLElement | null)?.closest("a")) e.preventDefault();
    };
    document.addEventListener("click", block, true);
    window.parent?.postMessage({ type: "aeon-bio-preview-ready" }, "*");
    return () => {
      window.removeEventListener("message", onMessage);
      document.removeEventListener("click", block, true);
    };
  }, []);

  return <BioView key={key} page={page} links={links} whatsapp={props.whatsapp} instagram={props.instagram} />;
}
