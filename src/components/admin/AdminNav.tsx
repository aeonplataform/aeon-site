"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function AdminNav({ items }: { items: { href: string; label: string }[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Painel" className="flex gap-1 overflow-x-auto px-3 pb-3 text-sm [scrollbar-width:none] lg:flex-col lg:px-4">
      {items.map((i) => {
        const active = i.href === "/admin" ? pathname === "/admin" : pathname?.startsWith(i.href);
        return (
          <Link
            key={i.href}
            href={i.href}
            className={`shrink-0 px-3 py-2 whitespace-nowrap transition-colors ${active ? "bg-ink text-cream" : "text-ink hover:bg-mist"}`}
          >
            {i.label}
          </Link>
        );
      })}
    </nav>
  );
}
