"use client";

import Link from "next/link";
import { PRODUCTS, type ProductKey } from "@/lib/products";
import { track } from "@/lib/track";

type Props = Omit<React.ComponentProps<typeof Link>, "href"> & {
  product: ProductKey;
  /** Onde o botão está na página: hero, planos, final. */
  place: string;
  href?: string;
};

/** Chamada para o formulário da frente. Registra o clique; a origem da campanha segue guardada na visita. */
export function CtaLink({ product, place, href, onClick, ...rest }: Props) {
  return (
    <Link
      href={href ?? PRODUCTS[product].formPath}
      onClick={(e) => {
        track("cta_click", { section: place });
        onClick?.(e);
      }}
      {...rest}
    />
  );
}
