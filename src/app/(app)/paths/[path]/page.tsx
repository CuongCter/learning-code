import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { NEED_LABEL } from "@/core/catalog";
import { getPath, getPaths, getSubject, isReady } from "@/core/registry";
import type { PathItem } from "@/core/types";
import { SubjectProgress } from "@/core/ui/SubjectProgress";

export function generateStaticParams() {
  return getPaths().map((p) => ({ path: p.id }));
}

export default async function PathPage({ params }: { params: Promise<{ path: string }> }) {
  const { path } = await params;
  const p = getPath(path);
  if (!p) notFound();

  const inPath = new Set(p.stages.flatMap((st) => st.items.map((it) => it.subjectId)));
  const total = inPath.size;

  const renderItem = (it: PathItem) => {
    const s = getSubject(it.subjectId);
    if (!s) return null;
    const ready = isReady(s);
    const missing = s.prerequisites
      .filter((id) => !inPath.has(id))
      .map((id) => getSubject(id))
      .filter((x) => x !== undefined);
    return (
      <li key={it.subjectId} className="relative pb-7 pl-8 last:pb-0">
        <span
          aria-hidden
          className={`station top-1 ${it.need === "required" ? "station-required" : ""}`}
        />
        <div className="flex flex-wrap items-baseline gap-x-3">
          <Link
            href={`/learn/${s.id}`}
            className="font-semibold hover:underline"
            style={{ "--subject": s.color } as CSSProperties}
          >
            {s.title}
          </Link>
          <span className="text-xs text-muted">
            {NEED_LABEL[it.need]}. {ready ? `${s.lessons.length} bài` : "Sắp có bài"}
          </span>
        </div>
        <p className="mt-1 max-w-prose text-sm text-muted">{it.why}</p>
        {missing.length > 0 && (
          <p className="mt-1 text-sm text-muted">
            Cần biết trước:{" "}
            {missing.map((m, i) => (
              <span key={m.id}>
                {i > 0 && ", "}
                <Link href={`/learn/${m.id}`} className="underline underline-offset-2">
                  {m.title}
                </Link>
              </span>
            ))}
            .
          </p>
        )}
        {ready && (
          <div className="w-56 max-w-full" style={{ "--subject": s.color } as CSSProperties}>
            <SubjectProgress
              subjectId={s.id}
              lessonIds={s.lessons.filter((l) => !l.soon).map((l) => l.id)}
            />
          </div>
        )}
      </li>
    );
  };

  return (
    <main
      className="mx-auto w-full max-w-3xl px-5 py-10 md:px-10 md:py-14"
      style={{ "--path": p.color } as CSSProperties}
    >
      <Link href="/paths" className="text-sm text-muted hover:text-ink hover:underline">
        Tất cả lộ trình
      </Link>
      <header className="mt-4 flex items-start gap-5">
        <span
          aria-hidden
          className="grid h-14 w-14 shrink-0 place-items-center rounded-md bg-[var(--path)] font-mono text-lg font-semibold text-white"
        >
          {p.icon}
        </span>
        <div>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{p.title}</h1>
          <p className="mt-2 max-w-prose font-serif text-lg leading-relaxed text-muted">{p.summary}</p>
          <p className="mt-3 max-w-prose text-sm text-muted">{p.fitsFor}</p>
          <p className="mt-1 text-sm text-muted">
            {p.stages.length} chặng, {total} môn, khoảng {p.duration}.
          </p>
        </div>
      </header>

      <p className="mt-10 text-sm text-muted">
        Chấm đặc là môn cần học. Chấm rỗng là môn nên học nhưng có thể để sau.
      </p>

      <ol className="mt-6 space-y-10">
        {p.stages.map((st) => (
          <li key={st.id}>
            <h2 className="text-xl font-semibold">{st.title}</h2>
            {st.pickOne ? (
              <div className="mt-3 rounded-md border border-dashed border-line px-4 py-4">
                <p className="mb-4 text-sm font-medium">Chọn một trong các môn dưới đây</p>
                <ul className="track">{st.items.map(renderItem)}</ul>
              </div>
            ) : (
              <ul className="track mt-4">{st.items.map(renderItem)}</ul>
            )}
          </li>
        ))}
      </ol>
    </main>
  );
}
