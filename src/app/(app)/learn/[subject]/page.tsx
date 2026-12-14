import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { KIND_LABEL, LEVEL_LABEL } from "@/core/catalog";
import { getPathsForSubject, getSubject, getSubjects, isReady } from "@/core/registry";
import { LessonRow } from "@/core/ui/LessonRow";
import { PracticeLinks } from "@/core/ui/PracticeLinks";
import { SubjectProgress } from "@/core/ui/SubjectProgress";

export function generateStaticParams() {
  return getSubjects().map((s) => ({ subject: s.id }));
}

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ subject: string }>;
}) {
  const { subject } = await params;
  const s = getSubject(subject);
  if (!s) notFound();
  const lessonById = new Map(s.lessons.map((l) => [l.id, l]));
  const ready = isReady(s);
  const readableIds = s.lessons.filter((l) => !l.soon).map((l) => l.id);
  const prerequisites = s.prerequisites
    .map((id) => getSubject(id))
    .filter((p) => p !== undefined);
  const paths = getPathsForSubject(s.id);

  return (
    <main
      className="mx-auto w-full max-w-3xl px-5 py-10 md:px-10 md:py-14"
      style={{ "--subject": s.color ?? "var(--accent)" } as CSSProperties}
    >
      <header className="flex items-start gap-5">
        <span
          aria-hidden
          className="grid h-14 w-14 shrink-0 place-items-center rounded-md bg-[var(--subject)] font-mono text-lg font-semibold text-white"
        >
          {s.icon}
        </span>
        <div>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{s.title}</h1>
          <p className="mt-2 max-w-prose font-serif text-lg leading-relaxed text-muted">
            {s.description}
          </p>
          <p className="mt-3 text-sm text-muted">
            {KIND_LABEL[s.kind]}, {LEVEL_LABEL[s.level].toLowerCase()}. Dùng cho {s.usedFor.join(", ")}.
          </p>
          {ready ? (
            <>
              <p className="mt-1 text-sm text-muted">
                {readableIds.length} bài, {s.cards.length} thẻ, {s.quizzes.length} câu hỏi
              </p>
              <div className="w-64 max-w-full">
                <SubjectProgress subjectId={s.id} lessonIds={readableIds} />
              </div>
            </>
          ) : (
            <p className="mt-1 text-sm text-muted">
              {s.lessons.length} bài đã lên danh sách, nội dung đang được soạn.
            </p>
          )}
        </div>
      </header>

      {prerequisites.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-semibold">Nên học trước</h2>
          <p className="mt-1 text-sm text-muted">
            Những môn này giúp bạn hiểu bài của {s.title} dễ hơn.
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {prerequisites.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/learn/${p.id}`}
                  style={{ "--subject": p.color } as CSSProperties}
                  className="flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-1.5 text-sm hover:bg-ink/[0.04]"
                >
                  <span aria-hidden className="h-4 w-1.5 rounded-full bg-[var(--subject)]" />
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {ready && (
        <PracticeLinks
          subjectId={s.id}
          quizCount={s.quizzes.length}
          exerciseIds={(s.exercises ?? []).map((e) => e.id)}
        />
      )}

      <h2 className="mt-14 text-xl font-semibold">Chương trình học</h2>
      <ol className="mt-6 border-l-2 border-line">
        {s.roadmap.map((stage, i) => (
          <li key={stage.id} className="relative pb-8 pl-8 last:pb-0">
            <span
              aria-hidden
              className="absolute top-0.5 -left-[0.8rem] grid h-6 w-6 place-items-center rounded-full bg-[var(--subject)] text-xs font-semibold text-white"
            >
              {i + 1}
            </span>
            <h3 className="font-semibold">{stage.title}</h3>
            <ul className="mt-3 divide-y divide-line rounded-md border border-line bg-surface">
              {stage.lessonIds.map((id) => {
                const lesson = lessonById.get(id);
                if (!lesson) return null;
                return (
                  <li key={id}>
                    <LessonRow
                      subjectId={s.id}
                      lessonId={lesson.id}
                      title={lesson.title}
                      minutes={lesson.minutes}
                      soon={lesson.soon}
                    />
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>

      {paths.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl font-semibold">Nằm trong lộ trình</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {paths.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/paths/${p.id}`}
                  style={{ "--subject": p.color } as CSSProperties}
                  className="flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-1.5 text-sm hover:bg-ink/[0.04]"
                >
                  <span aria-hidden className="h-4 w-1.5 rounded-full bg-[var(--subject)]" />
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
