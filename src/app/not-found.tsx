import type { Metadata } from "next";
import { NotFoundBody } from "@/components/site/NotFoundBody";
import SiteLayout from "./(site)/layout";

export const metadata: Metadata = { title: "Página não encontrada" };

/** Endereço que não existe em nenhuma área do site. */
export default function NotFound() {
  return (
    <SiteLayout>
      <NotFoundBody />
    </SiteLayout>
  );
}
