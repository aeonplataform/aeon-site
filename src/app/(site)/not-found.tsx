import Link from "next/link";

export default function NotFound() {
  return (
    <section className="paper">
      <div className="wrap py-32 md:py-44">
        <p className="eyebrow">Página não encontrada</p>
        <h1 className="display h-section mt-6 max-w-2xl">Esta página ainda não ganhou forma.</h1>
        <Link href="/" className="btn btn-primary mt-10">
          Voltar ao início
        </Link>
      </div>
    </section>
  );
}
