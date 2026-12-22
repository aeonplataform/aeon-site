"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import type { ProductKey } from "@/lib/products";

/** Consulta a situação da análise, com intervalos crescentes, e atualiza a página quando ela mudar. */
export function ResultPoller({ product }: { product: ProductKey }) {
  const router = useRouter();
  useEffect(() => {
    let stop = false;
    let timer: ReturnType<typeof setTimeout>;
    let wait = 3000;
    const tick = async () => {
      try {
        const r = await fetch(`/api/resultado?produto=${product}`, { cache: "no-store" });
        const { status } = (await r.json()) as { status: string | null };
        if (stop) return;
        if (r.ok && status !== "processando") {
          router.refresh();
          return;
        }
      } catch {}
      if (stop) return;
      wait = Math.min(wait * 1.3, 12_000);
      timer = setTimeout(tick, wait);
    };
    timer = setTimeout(tick, wait);
    return () => {
      stop = true;
      clearTimeout(timer);
    };
  }, [product, router]);
  return null;
}
