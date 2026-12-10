import Link from "next/link";

export function ListPage({
  title,
  newHref,
  newLabel,
  description,
  rows,
  empty,
}: {
  title: string;
  newHref: string;
  newLabel: string;
  description?: string;
  rows: { id: string; href: string; title: string; meta?: string; badge?: string; image?: string | null; muted?: boolean }[];
  empty: string;
}) {
  return (
    <div className="max-w-5xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="display text-[2.6rem]">{title}</h1>
          {description && <p className="mt-2 max-w-xl text-sm text-muted">{description}</p>}
        </div>
        <Link href={newHref} className="btn btn-primary min-h-10 px-5 text-[0.7rem]">{newLabel}</Link>
      </div>
      <ul className="mt-10 divide-y divide-line border-y border-line">
        {rows.map((r) => (
          <li key={r.id}>
            <Link href={r.href} className="flex items-center gap-5 py-4 hover:bg-cream">
              {r.image !== undefined && (
                <span className="h-16 w-12 shrink-0 overflow-hidden bg-mist">
                  {/* eslint-disable-next-line @next/next/no-img-element -- miniatura do painel */}
                  {r.image && <img src={r.image} alt="" className="h-full w-full object-cover" />}
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className={`block font-semibold ${r.muted ? "text-muted" : "text-ink"}`}>{r.title}</span>
                {r.meta && <span className="block truncate text-sm text-muted">{r.meta}</span>}
              </span>
              {r.badge && <span className="shrink-0 bg-mist px-2 py-0.5 text-xs text-ink">{r.badge}</span>}
            </Link>
          </li>
        ))}
        {!rows.length && <li className="py-10 text-center text-muted">{empty}</li>}
      </ul>
    </div>
  );
}
