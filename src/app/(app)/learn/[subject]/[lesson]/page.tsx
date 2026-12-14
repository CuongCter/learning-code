import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { getSubject, getSubjects } from "@/core/registry";
import { LessonDoneButton } from "@/core/ui/LessonDoneButton";

export function generateStaticParams() {
  return getSubjects().flatMap((s) =>
    s.lessons.filter((l) => !l.soon).map((l) => ({ subject: s.id, lesson: l.id })),
  );
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ subject: string; lesson: string }>;
}) {
  const { subject, lesson: lessonId } = await params;
  const s = getSubject(subject);
  const readable = s ? s.lessons.filter((l) => !l.soon) : [];
  const index = readable.findIndex((l) => l.id === lessonId);
  if (!s || index < 0) notFound();

  const lesson = readable[index];
  const prev = readable[index - 1];
  const next = readable[index + 1];

  // Chỉ import file đã được khai báo trong manifest (đã kiểm tra ở trên).
  const { default: Content } = await import(
    `@/subjects/${s.id}/content/${lesson.slug}.mdx`
  );

  return (
    <main
      className="mx-auto w-full max-w-3xl px-5 py-10 md:px-10 md:py-14"
      style={{ "--subject": s.color ?? "var(--accent)" } as CSSProperties}
    >
      <Link
        href={`/learn/${s.id}`}
        className="text-sm text-muted hover:text-ink hover:underline"
      >
        Quay lại {s.title}
      </Link>
      <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
        {lesson.title}
      </h1>
      {lesson.minutes && (
        <p className="mt-2 text-sm text-muted">Khoảng {lesson.minutes} phút đọc</p>
      )}

      <article className="lesson mt-10">
        <Content />
      </article>

      <div className="mt-14 border-t border-line pt-8">
        <LessonDoneButton subjectId={s.id} lessonId={lesson.id} />
        <nav
          aria-label="Chuyển bài"
          className="mt-8 flex items-start justify-between gap-6 text-sm"
        >
          {prev ? (
            <Link href={`/learn/${s.id}/${prev.id}`} className="hover:underline">
              <span className="block text-muted">Bài trước</span>
              <span className="font-semibold">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={`/learn/${s.id}/${next.id}`}
              className="text-right hover:underline"
            >
              <span className="block text-muted">Bài tiếp theo</span>
              <span className="font-semibold">{next.title}</span>
            </Link>
          )}
        </nav>
      </div>
    </main>
  );
}
