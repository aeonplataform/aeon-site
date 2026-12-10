"use client";

import { useActionState, useState } from "react";
import { requestPasswordReset, signIn } from "@/lib/admin/actions";

export function LoginForm({ back }: { back?: string }) {
  const [mode, setMode] = useState<"login" | "reset">("login");
  const [state, action, pending] = useActionState(mode === "login" ? signIn : requestPasswordReset, {});
  return (
    <form action={action} className="space-y-5" key={mode}>
      {back && <input type="hidden" name="voltar" value={back} />}
      <div className="field">
        <label htmlFor="email">E-mail</label>
        <input id="email" name="email" type="email" autoComplete="username" required className="input" />
      </div>
      {mode === "login" && (
        <div className="field">
          <label htmlFor="password">Senha</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required className="input" />
        </div>
      )}
      {state.error && <p role="alert" className="error-text">{state.error}</p>}
      {state.message && <p role="status" className="text-sm text-blue">{state.message}</p>}
      <button type="submit" className="btn btn-primary w-full" disabled={pending}>
        {pending ? "Aguarde…" : mode === "login" ? "Entrar" : "Enviar link"}
      </button>
      <button type="button" className="text-sm text-muted underline" onClick={() => setMode(mode === "login" ? "reset" : "login")}>
        {mode === "login" ? "Esqueci minha senha" : "Voltar para o login"}
      </button>
    </form>
  );
}
