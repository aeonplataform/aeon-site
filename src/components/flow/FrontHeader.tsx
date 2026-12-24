"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AreasMenu } from "@/components/site/AreasMenu";
import { Logo } from "@/components/site/Logo";
import { productFromPath } from "@/lib/products";
import { CtaLink } from "./CtaLink";

/** Cabeçalho enxuto das frentes: marca, nome da frente (que abre as outras) e uma única chamada. Some a chamada fora da página de venda. */
export function FrontHeader() {
  const pathname = usePathname();
  const product = productFromPath(pathname);
  if (!product) return null;
  const landing = pathname === product.path;
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur" data-front={product.key}>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:bg-cream focus:p-3">
        Pular para o conteúdo
      </a>
      <div className="wrap flex h-16 items-center justify-between gap-4 md:h-20">
        <div className="flex min-w-0 items-center gap-3 md:gap-4">
          <Link href="/" aria-label="AEON, página inicial" className="shrink-0">
            <Logo className="h-6 w-auto md:h-7" />
          </Link>
          <span aria-hidden className="h-5 w-px shrink-0 bg-ink/25" />
          {landing ? (
            <AreasMenu place="frente" className="text-[0.95rem] font-semibold whitespace-nowrap text-ink" panelClassName="-left-24 md:left-0">
              {product.name.replace(/^AEON /, "")}
              <span className="sr-only">, ver as outras frentes da AEON</span>
            </AreasMenu>
          ) : (
            <Link href={product.path} className="truncate text-[0.95rem] font-semibold text-ink">
              {product.name.replace(/^AEON /, "")}
            </Link>
          )}
        </div>
        {landing && (
          <CtaLink product={product.key} place="cabecalho" className="btn btn-primary min-h-11 shrink-0 px-4 text-[0.72rem] md:px-6">
            <span className="sm:hidden" aria-hidden>
              {product.ctaShort}
            </span>
            <span className="sr-only sm:not-sr-only">{product.cta}</span>
          </CtaLink>
        )}
      </div>
    </header>
  );
}
