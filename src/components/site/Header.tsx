"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AreaLinks, AreasMenu } from "./AreasMenu";
import { Logo } from "./Logo";

export const NAV = [
  { href: "/sobre", label: "Sobre" },
  { href: "/metodo", label: "Método" },
  { href: "/ecossistema", label: "Ecossistema" },
  { href: "/livros", label: "Obras" },
  { href: "/contato", label: "Contato" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fecha o menu ao trocar de página
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Na página inicial o cabeçalho começa transparente, sobre o céu.
  const light = pathname === "/" && !scrolled && !open;

  return (
    <header
      className={`top-0 z-40 transition-[background-color,box-shadow] duration-500 ${pathname === "/" ? "fixed inset-x-0" : "sticky"} ${
        scrolled || open ? "bg-paper/95 shadow-[0_1px_0_rgba(23,60,86,0.08)] backdrop-blur" : "bg-paper/0"
      }`}
    >
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:bg-cream focus:p-3">
        Pular para o conteúdo
      </a>
      <div className="wrap flex h-18 items-center justify-between gap-6 md:h-22">
        <Link href="/" aria-label="AEON, página inicial" className="shrink-0">
          <Logo light={light} className="h-7 w-auto md:h-8" />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex xl:gap-9">
          {NAV.map((item) => {
            const look = `text-[0.8rem] tracking-[0.12em] uppercase transition-colors hover:text-blue ${
              light ? "text-cream hover:text-cream/70" : pathname?.startsWith(item.href) ? "text-blue" : "text-ink"
            }`;
            return item.href === "/ecossistema" ? (
              <AreasMenu
                key={item.href}
                place="menu"
                className={look}
                panelClassName="-left-5"
                footer={(close) => (
                  <Link href="/ecossistema" onClick={close} className="mt-2 block border-t border-line px-5 pt-4 pb-3 text-[0.9rem] text-ink hover:text-blue">
                    Ver todo o ecossistema
                  </Link>
                )}
              >
                {item.label}
              </AreasMenu>
            ) : (
              <Link key={item.href} href={item.href} className={look}>
                {item.label}
              </Link>
            );
          })}
          {/* Página independente (fora do app): link comum */}
          <a
            href="/diagnostico"
            className={`text-[0.8rem] tracking-[0.12em] uppercase transition-colors ${light ? "text-cream hover:text-cream/70" : "text-ink hover:text-blue"}`}
          >
            Diagnóstico
          </a>
          <Link href="/publique" className={`btn min-h-11 px-5 text-[0.72rem] ${light ? "btn-light" : "btn-primary"}`}>
            Apresentar meu projeto
          </Link>
        </nav>

        <button
          type="button"
          className="relative -mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`absolute h-px w-6 transition-transform duration-500 ${light ? "bg-cream" : "bg-ink"} ${open ? "rotate-45" : "-translate-y-1"}`}
          />
          <span
            className={`absolute h-px w-6 transition-transform duration-500 ${light ? "bg-cream" : "bg-ink"} ${open ? "-rotate-45" : "translate-y-1"}`}
          />
        </button>
      </div>

      <div
        id="menu-mobile"
        hidden={!open}
        className="paper fixed inset-x-0 top-18 bottom-0 z-40 overflow-y-auto bg-paper lg:hidden"
      >
        <nav aria-label="Menu" className="wrap flex min-h-full flex-col justify-between pt-8 pb-10">
          <ul className="space-y-1">
            {[{ href: "/", label: "Início" }, ...NAV, { href: "/publique", label: "Apresentar meu projeto" }].map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-baseline gap-4 border-b border-line py-4 font-display text-[1.85rem] leading-none text-ink"
                >
                  <span className="font-sans text-[0.7rem] tracking-[0.2em] text-blue">0{i + 1}</span>
                  {item.label}
                </Link>
                {item.href === "/ecossistema" && (
                  <div className="border-b border-line py-3 pl-9">
                    <AreaLinks place="menu_celular" onPick={() => setOpen(false)} />
                  </div>
                )}
              </li>
            ))}
            <li>
              <a href="/diagnostico" className="flex items-baseline gap-4 border-b border-line py-4 font-display text-[1.85rem] leading-none text-ink">
                <span className="font-sans text-[0.7rem] tracking-[0.2em] text-blue">0{NAV.length + 3}</span>
                Diagnóstico AEON
              </a>
            </li>
          </ul>
          <Link href="/publique" className="btn btn-primary mt-10 w-full">
            Apresentar meu projeto
          </Link>
        </nav>
      </div>
    </header>
  );
}
