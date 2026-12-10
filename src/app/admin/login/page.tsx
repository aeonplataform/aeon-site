import { Logo } from "@/components/site/Logo";
import { LoginForm } from "./LoginForm";

const ERRORS: Record<string, string> = {
  acesso: "Sua conta não tem permissão para acessar o painel do site.",
  config: "O painel ainda não está conectado ao banco de dados.",
  link: "O link expirou ou é inválido. Peça um novo.",
};

export default async function Login({ searchParams }: { searchParams: Promise<{ erro?: string; voltar?: string }> }) {
  const { erro, voltar } = await searchParams;
  return (
    <main className="paper flex min-h-svh items-center justify-center px-5 py-16">
      <div className="w-full max-w-sm">
        <Logo className="h-9 w-auto" />
        <h1 className="display mt-10 text-[2rem]">Painel do site</h1>
        <p className="mt-3 text-sm text-muted">Acesso restrito à equipe AEON. Use a mesma conta do AEON OS.</p>
        {erro && ERRORS[erro] && (
          <p role="alert" className="mt-6 border-l-2 border-[#a3423a] bg-[#a3423a]/5 px-4 py-3 text-sm text-[#7d2f29]">
            {ERRORS[erro]}
          </p>
        )}
        <div className="mt-8">
          <LoginForm back={voltar} />
        </div>
      </div>
    </main>
  );
}
