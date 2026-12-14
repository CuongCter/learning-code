import Link from "next/link";
import type { CSSProperties } from "react";
import { getPaths, getReadySubjects, getSubjects } from "@/core/registry";
import { ReviewLine } from "@/core/ui/ReviewLine";
import { StreakLine } from "@/core/ui/StreakLine";
import { SubjectProgress } from "@/core/ui/SubjectProgress";

export default function Dashboard() {
  const subjects = getReadySubjects();
  const total = getSubjects().length;
  const pathCount = getPaths().length;
  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-10 md:px-10 md:py-14">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
        Hôm nay học gì?
      </h1>
      <p className="mt-3 max-w-prose font-serif text-lg leading-relaxed text-muted">
        Mỗi môn là một cuốn riêng. Chọn một cuốn để học tiếp.
      </p>
      <StreakLine />
      <ReviewLine />

      <ul className="mt-12 flex flex-wrap items-end gap-x-7 gap-y-10 border-b-[3px] border-ink/80 px-2 pb-0">
        {subjects.map((s, i) => (
          <li
            key={s.id}
            className="shelf-in"
            style={{ "--i": i } as CSSProperties}
          >
            <Link
              href={`/learn/${s.id}`}
              className="group block"
              style={{ "--subject": s.color ?? "var(--accent)" } as CSSProperties}
              aria-label={`${s.title}: ${s.lessons.filter((l) => !l.soon).length} bài, ${s.cards.length} thẻ, ${s.quizzes.length} câu hỏi`}
            >
              <span className="spine">
                <span className="font-mono text-sm font-semibold">{s.icon}</span>
                <span className="spine-title">{s.title}</span>
              </span>
            </Link>
          </li>
        ))}
        <li className="shelf-in" style={{ "--i": subjects.length } as CSSProperties}>
          <Link
            href="/subjects"
            className="grid h-[17rem] w-[5.5rem] place-items-center rounded-t-lg border-2 border-dashed border-line px-2 text-center text-xs text-muted hover:border-ink hover:text-ink"
          >
            Xem thêm {total - subjects.length} môn đang soạn
          </Link>
        </li>
      </ul>

      <ul className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2">
        {subjects.map((s) => (
          <li
            key={s.id}
            className="border-l-4 pl-4"
            style={{ borderColor: s.color, "--subject": s.color } as CSSProperties}
          >
            <Link
              href={`/learn/${s.id}`}
              className="font-semibold hover:underline"
            >
              {s.title}
            </Link>
            <p className="mt-0.5 text-sm text-muted">{s.description}</p>
            <p className="mt-1 text-xs text-muted">
              {s.lessons.filter((l) => !l.soon).length} bài, {s.cards.length} thẻ, {s.quizzes.length} câu hỏi
            </p>
            <SubjectProgress subjectId={s.id} lessonIds={s.lessons.filter((l) => !l.soon).map((l) => l.id)} />
          </li>
        ))}
      </ul>

      <section className="mt-14 grid gap-4 sm:grid-cols-2">
        <Link
          href="/paths"
          className="block rounded-md border border-line bg-surface px-5 py-4 hover:bg-ink/[0.04]"
        >
          <span className="block font-semibold">Chọn lộ trình theo nghề</span>
          <span className="mt-1 block text-sm text-muted">
            {pathCount} lộ trình, từ Frontend đến AI, xếp sẵn thứ tự môn nên học.
          </span>
        </Link>
        <Link
          href="/subjects"
          className="block rounded-md border border-line bg-surface px-5 py-4 hover:bg-ink/[0.04]"
        >
          <span className="block font-semibold">Xem tất cả môn học</span>
          <span className="mt-1 block text-sm text-muted">
            {total} môn gồm ngôn ngữ, kiến thức nền và công nghệ.
          </span>
        </Link>
      </section>
    </main>
  );
}
