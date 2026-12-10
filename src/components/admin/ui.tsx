"use client";

import { useActionState, useEffect, useState } from "react";
import { browserClient } from "@/lib/supabase/browser";
import type { ActionState } from "@/lib/admin/actions";

export function AdminForm({
  action,
  children,
  submit = "Salvar",
}: {
  action: (s: ActionState, f: FormData) => Promise<ActionState>;
  children: React.ReactNode;
  submit?: string;
}) {
  const [state, formAction, pending] = useActionState(action, {});
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("salvo")) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- aviso após redirecionamento de criação
      setSaved(true);
    }
  }, []);
  return (
    <form action={formAction} className="space-y-8">
      {children}
      <div className="sticky bottom-0 -mx-5 flex flex-wrap items-center gap-4 border-t border-line bg-paper/95 px-5 py-4 backdrop-blur md:-mx-10 md:px-10">
        <button type="submit" className="btn btn-primary min-h-11" disabled={pending}>
          {pending ? "Salvando…" : submit}
        </button>
        {state.error && (
          <p role="alert" className="text-sm text-[#a3423a]">
            {state.error}
          </p>
        )}
        {!state.error && (state.message || (saved && !state.ok)) && (
          <p role="status" className="text-sm text-blue">
            {state.message || "Salvo."}
          </p>
        )}
      </div>
    </form>
  );
}

export function F({
  label,
  name,
  defaultValue,
  textarea,
  hint,
  type = "text",
  rows,
  required,
  placeholder,
}: {
  label: string;
  name: string;
  defaultValue?: string | number | null;
  textarea?: boolean;
  hint?: string;
  type?: string;
  rows?: number;
  required?: boolean;
  placeholder?: string;
}) {
  const id = `a-${name}`;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {textarea ? (
        <textarea id={id} name={name} defaultValue={defaultValue ?? ""} rows={rows ?? 5} className="input" required={required} placeholder={placeholder} />
      ) : (
        <input id={id} name={name} type={type} defaultValue={defaultValue ?? ""} className="input" required={required} placeholder={placeholder} />
      )}
      {hint && <p className="hint">{hint}</p>}
    </div>
  );
}

export function Check({ label, name, defaultChecked, hint }: { label: string; name: string; defaultChecked?: boolean; hint?: string }) {
  return (
    <label className="flex items-start gap-3 text-sm">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="mt-1 h-4 w-4 accent-ink" />
      <span>
        <span className="font-semibold text-ink">{label}</span>
        {hint && <span className="block text-muted">{hint}</span>}
      </span>
    </label>
  );
}

export function Section({ title, children, description }: { title: string; children: React.ReactNode; description?: string }) {
  return (
    <fieldset className="space-y-6 border-t border-line pt-8">
      <legend className="sr-only">{title}</legend>
      <div>
        <h2 className="display text-[1.4rem]">{title}</h2>
        {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      </div>
      {children}
    </fieldset>
  );
}

async function upload(file: File, folder: string) {
  const supabase = browserClient();
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from("site-public").upload(path, file, { cacheControl: "31536000", upsert: false });
  if (error) throw error;
  return supabase.storage.from("site-public").getPublicUrl(path).data.publicUrl;
}

export function ImageUpload({ name, label, defaultValue, folder, hint }: { name: string; label: string; defaultValue?: string | null; folder: string; hint?: string }) {
  const [url, setUrl] = useState(defaultValue ?? "");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  return (
    <div className="field">
      <span className="text-[0.78rem] font-semibold tracking-[0.06em] text-ink">{label}</span>
      <input type="hidden" name={name} value={url} />
      <div className="flex flex-wrap items-start gap-5">
        <div className="flex h-40 w-32 items-center justify-center overflow-hidden border border-line bg-white">
          {url ? (
            // eslint-disable-next-line @next/next/no-img-element -- pré-visualização no painel
            <img src={url} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="px-2 text-center text-xs text-muted">Sem imagem</span>
          )}
        </div>
        <div className="space-y-2 text-sm">
          <label className="btn btn-ghost min-h-10 cursor-pointer px-4 text-[0.7rem]">
            {busy ? "Enviando…" : url ? "Trocar imagem" : "Enviar imagem"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              className="sr-only"
              disabled={busy}
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                if (file.size > 10 * 1024 * 1024) return setErr("A imagem deve ter no máximo 10 MB.");
                setBusy(true);
                setErr("");
                try {
                  setUrl(await upload(file, folder));
                } catch (x) {
                  setErr(`Falha no envio: ${(x as Error).message}`);
                } finally {
                  setBusy(false);
                }
              }}
            />
          </label>
          {url && (
            <button type="button" className="block text-xs text-muted underline" onClick={() => setUrl("")}>
              Remover imagem
            </button>
          )}
          {hint && <p className="hint max-w-xs">{hint}</p>}
          {err && <p className="error-text">{err}</p>}
        </div>
      </div>
    </div>
  );
}

export function GalleryUpload({ name, label, defaultValue, folder }: { name: string; label: string; defaultValue: string[]; folder: string }) {
  const [urls, setUrls] = useState<string[]>(defaultValue);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  return (
    <div className="field">
      <span className="text-[0.78rem] font-semibold tracking-[0.06em] text-ink">{label}</span>
      <input type="hidden" name={name} value={JSON.stringify(urls)} />
      <div className="flex flex-wrap gap-3">
        {urls.map((u, i) => (
          <div key={u} className="relative h-32 w-24 overflow-hidden border border-line bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element -- pré-visualização no painel */}
            <img src={u} alt="" className="h-full w-full object-cover" />
            <button
              type="button"
              aria-label="Remover foto"
              className="absolute top-1 right-1 bg-paper/90 px-1.5 text-xs"
              onClick={() => setUrls(urls.filter((_, j) => j !== i))}
            >
              ×
            </button>
          </div>
        ))}
        <label className="flex h-32 w-24 cursor-pointer items-center justify-center border border-dashed border-ink/30 text-center text-xs text-muted">
          {busy ? "Enviando…" : "+ Fotos"}
          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="sr-only"
            disabled={busy}
            onChange={async (e) => {
              const files = [...(e.target.files ?? [])];
              if (!files.length) return;
              setBusy(true);
              setErr("");
              try {
                const added: string[] = [];
                for (const f of files) added.push(await upload(f, folder));
                setUrls((u) => [...u, ...added]);
              } catch (x) {
                setErr(`Falha no envio: ${(x as Error).message}`);
              } finally {
                setBusy(false);
              }
            }}
          />
        </label>
      </div>
      {err && <p className="error-text">{err}</p>}
    </div>
  );
}

type Col = { key: string; label: string; type?: "text" | "checkbox" | "textarea" };

/** Lista editável salva como JSON (entregas, cronograma, perguntas frequentes). */
export function ListEditor({ name, columns, defaultValue, addLabel }: { name: string; columns: Col[]; defaultValue: Record<string, unknown>[]; addLabel: string }) {
  const [rows, setRows] = useState<Record<string, unknown>[]>(defaultValue);
  const set = (i: number, k: string, v: unknown) => setRows(rows.map((r, j) => (j === i ? { ...r, [k]: v } : r)));
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= rows.length) return;
    const copy = [...rows];
    [copy[i], copy[j]] = [copy[j], copy[i]];
    setRows(copy);
  };
  return (
    <div className="space-y-3">
      <input type="hidden" name={name} value={JSON.stringify(rows)} />
      {rows.map((r, i) => (
        <div key={i} className="flex flex-wrap items-start gap-3 border border-line bg-white p-3">
          {columns.map((c) =>
            c.type === "checkbox" ? (
              <label key={c.key} className="flex items-center gap-2 pt-3 text-sm">
                <input type="checkbox" checked={Boolean(r[c.key])} onChange={(e) => set(i, c.key, e.target.checked)} className="h-4 w-4 accent-ink" />
                {c.label}
              </label>
            ) : c.type === "textarea" ? (
              <textarea key={c.key} aria-label={c.label} placeholder={c.label} value={String(r[c.key] ?? "")} onChange={(e) => set(i, c.key, e.target.value)} className="input min-h-24 flex-1 basis-full" />
            ) : (
              <input key={c.key} aria-label={c.label} placeholder={c.label} value={String(r[c.key] ?? "")} onChange={(e) => set(i, c.key, e.target.value)} className="input min-w-40 flex-1" />
            ),
          )}
          <div className="flex gap-1 pt-2 text-xs">
            <button type="button" className="px-2 py-1 text-muted hover:text-ink" onClick={() => move(i, -1)} aria-label="Subir">↑</button>
            <button type="button" className="px-2 py-1 text-muted hover:text-ink" onClick={() => move(i, 1)} aria-label="Descer">↓</button>
            <button type="button" className="px-2 py-1 text-[#a3423a]" onClick={() => setRows(rows.filter((_, j) => j !== i))}>
              Remover
            </button>
          </div>
        </div>
      ))}
      <button
        type="button"
        className="btn btn-ghost min-h-10 px-4 text-[0.7rem]"
        onClick={() => setRows([...rows, Object.fromEntries(columns.map((c) => [c.key, c.type === "checkbox" ? false : ""]))])}
      >
        {addLabel}
      </button>
    </div>
  );
}

export function DeleteButton({ action, label = "Remover" }: { action: () => Promise<void>; label?: string }) {
  const [confirming, setConfirming] = useState(false);
  return (
    <form action={action} className="inline-flex items-center gap-3">
      {confirming ? (
        <>
          <span className="text-sm text-muted">Tem certeza? Não dá para desfazer.</span>
          <button type="submit" className="text-sm font-semibold text-[#a3423a] underline">
            Sim, remover
          </button>
          <button type="button" className="text-sm text-muted underline" onClick={() => setConfirming(false)}>
            Cancelar
          </button>
        </>
      ) : (
        <button type="button" className="text-sm text-[#a3423a] underline" onClick={() => setConfirming(true)}>
          {label}
        </button>
      )}
    </form>
  );
}

const VIDEO_TYPES = "video/mp4,video/webm,video/quicktime";
const MAX_VIDEO = 50 * 1024 * 1024;

function UploadButton({ accept, label, max, folder, onDone }: { accept: string; label: string; max: number; folder: string; onDone: (url: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  return (
    <span className="inline-flex flex-col gap-1">
      <label className="btn btn-ghost min-h-10 cursor-pointer px-4 text-[0.7rem]">
        {busy ? "Enviando…" : label}
        <input
          type="file"
          accept={accept}
          className="sr-only"
          disabled={busy}
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            if (file.size > max) return setErr(`O arquivo deve ter no máximo ${Math.round(max / 1024 / 1024)} MB.`);
            setBusy(true);
            setErr("");
            try {
              onDone(await upload(file, folder));
            } catch (x) {
              setErr(`Falha no envio: ${(x as Error).message}`);
            } finally {
              setBusy(false);
            }
          }}
        />
      </label>
      {err && <span className="error-text">{err}</span>}
    </span>
  );
}

/** Um vídeo: envio de arquivo (até 50 MB) ou link do YouTube/Vimeo. */
export function VideoUpload({ name, label, defaultValue, folder, hint }: { name: string; label: string; defaultValue?: string | null; folder: string; hint?: string }) {
  const [url, setUrl] = useState(defaultValue ?? "");
  const id = `a-${name}`;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="flex flex-wrap items-center gap-3">
        <input id={id} name={name} type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://" className="input max-w-md flex-1" />
        <UploadButton accept={VIDEO_TYPES} label="Enviar vídeo" max={MAX_VIDEO} folder={folder} onDone={setUrl} />
      </div>
      <p className="hint">{hint ?? "Envie um arquivo MP4 vertical (até 50 MB) ou cole um link do YouTube ou Vimeo."}</p>
    </div>
  );
}

type VideoItem = { url: string; poster?: string; caption?: string };

/** Lista de vídeos verticais com capa e legenda. */
export function VideoListUpload({ name, label, defaultValue, folder }: { name: string; label: string; defaultValue: VideoItem[]; folder: string }) {
  const [items, setItems] = useState<VideoItem[]>(defaultValue ?? []);
  const set = (i: number, patch: Partial<VideoItem>) => setItems(items.map((it, j) => (j === i ? { ...it, ...patch } : it)));
  return (
    <div className="field">
      <span className="text-[0.78rem] font-semibold tracking-[0.06em] text-ink">{label}</span>
      <input type="hidden" name={name} value={JSON.stringify(items.filter((x) => x.url))} />
      <div className="space-y-4">
        {items.map((it, i) => (
          <div key={i} className="space-y-3 border border-line bg-white p-4">
            <div className="flex flex-wrap items-center gap-3">
              <input
                aria-label="Endereço do vídeo"
                value={it.url}
                onChange={(e) => set(i, { url: e.target.value })}
                placeholder="Link do vídeo ou envie o arquivo"
                className="input flex-1"
              />
              <UploadButton accept={VIDEO_TYPES} label="Enviar vídeo" max={MAX_VIDEO} folder={folder} onDone={(url) => set(i, { url })} />
            </div>
            <input aria-label="Legenda" value={it.caption ?? ""} onChange={(e) => set(i, { caption: e.target.value })} placeholder="Legenda (ex.: Entrega do livro para a autora)" className="input" />
            <div className="flex flex-wrap items-center gap-3 text-sm">
              {it.poster && (
                // eslint-disable-next-line @next/next/no-img-element -- pré-visualização no painel
                <img src={it.poster} alt="" className="h-20 w-12 object-cover" />
              )}
              <UploadButton accept="image/jpeg,image/png,image/webp" label={it.poster ? "Trocar capa" : "Enviar capa (opcional)"} max={10 * 1024 * 1024} folder={folder} onDone={(poster) => set(i, { poster })} />
              <button type="button" className="ml-auto text-xs text-muted underline" onClick={() => setItems(items.filter((_, j) => j !== i))}>
                Remover vídeo
              </button>
            </div>
          </div>
        ))}
      </div>
      <button type="button" className="btn btn-ghost mt-3 min-h-10 px-4 text-[0.7rem]" onClick={() => setItems([...items, { url: "" }])}>
        Adicionar vídeo
      </button>
    </div>
  );
}
