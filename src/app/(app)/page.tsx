import Link from "next/link";
import type { CSSProperties } from "react";
import { getSubjects } from "@/core/registry";
import { ReviewLine } from "@/core/ui/ReviewLine";
import { StreakLine } from "@/core/ui/StreakLine";
import { SubjectProgress } from "@/core/ui/SubjectProgress";

export default function Dashboard() {
  const subjects = getSubjects();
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
              aria-label={`${s.title}: ${s.lessons.length} bài, ${s.cards.length} thẻ, ${s.quizzes.length} câu hỏi`}
            >
              <span className="spine">
                <span className="font-mono text-sm font-semibold">{s.icon}</span>
                <span className="spine-title">{s.title}</span>
              </span>
            </Link>
          </li>
        ))}
        <li
          className="shelf-in mb-0 grid h-[17rem] w-[5.5rem] place-items-center rounded-t-lg border-2 border-dashed border-line px-2 text-center text-xs text-muted"
          style={{ "--i": subjects.length } as CSSProperties}
        >
          Chỗ cho môn tiếp theo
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
              {s.lessons.length} bài, {s.cards.length} thẻ, {s.quizzes.length} câu hỏi
            </p>
            <SubjectProgress subjectId={s.id} lessonIds={s.lessons.map((l) => l.id)} />
          </li>
        ))}
      </ul>
    </main>
  );
}
