"use client";

import { useActionState } from "react";
import { Logo } from "@/components/site/Logo";
import { updatePassword } from "@/lib/admin/actions";

export default function Redefinir() {
  const [state, action, pending] = useActionState(updatePassword, {});
  return (
    <main className="paper flex min-h-svh items-center justify-center px-5 py-16">
      <form action={action} className="w-full max-w-sm space-y-5">
        <Logo className="h-9 w-auto" />
        <h1 className="display pt-6 text-[2rem]">Nova senha</h1>
        <div className="field">
          <label htmlFor="password">Nova senha</label>
          <input id="password" name="password" type="password" minLength={10} autoComplete="new-password" required className="input" />
        </div>
        <div className="field">
          <label htmlFor="confirm">Confirme a senha</label>
          <input id="confirm" name="confirm" type="password" minLength={10} autoComplete="new-password" required className="input" />
        </div>
        {state.error && <p role="alert" className="error-text">{state.error}</p>}
        <button type="submit" className="btn btn-primary w-full" disabled={pending}>
          {pending ? "Salvando…" : "Salvar senha"}
        </button>
      </form>
    </main>
  );
}
