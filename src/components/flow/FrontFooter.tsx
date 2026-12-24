"use client";

import { usePathname } from "next/navigation";
import { productFromPath, type ProductKey } from "@/lib/products";

/** Rodapé das frentes: o institucional, ou o da própria frente quando ela tem um. */
export function FrontFooter({ children, own }: { children: React.ReactNode; own: Partial<Record<ProductKey, React.ReactNode>> }) {
  const product = productFromPath(usePathname());
  return (product && own[product.key]) ?? children;
}
