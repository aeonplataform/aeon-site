import Link from "next/link";

export function NotFoundBody() {
  return (
    <section className="paper">
      <div className="wrap py-32 md:py-44">
        <p className="eyebrow">Página não encontrada</p>
        <h1 className="display h-section mt-6 max-w-2xl">Esta página ainda não ganhou forma.</h1>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            Voltar ao início
          </Link>
          <Link href="/ecossistema" className="btn btn-ghost">
            Conhecer as frentes da AEON
          </Link>
        </div>
      </div>
    </section>
  );
}
