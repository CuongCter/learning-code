import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { getSubject, getSubjects } from "@/core/registry";
import { ExercisePanel } from "@/core/ui/ExercisePanel";

export function generateStaticParams() {
  return getSubjects()
    .filter((s) => (s.exercises ?? []).length > 0)
    .map((s) => ({ subject: s.id }));
}

export default async function PracticePage({
  params,
}: {
  params: Promise<{ subject: string }>;
}) {
  const { subject } = await params;
  const s = getSubject(subject);
  const exercises = s?.exercises ?? [];
  if (!s || exercises.length === 0) notFound();

  return (
    <main
      className="mx-auto w-full max-w-3xl px-5 py-10 md:px-10 md:py-14"
      style={{ "--subject": s.color ?? "var(--accent)" } as CSSProperties}
    >
      <Link href={`/learn/${s.id}`} className="text-sm text-muted hover:text-ink hover:underline">
        Quay lại {s.title}
      </Link>
      <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
        Luyện code {s.title}
      </h1>
      <p className="mt-2 max-w-prose text-sm text-muted">
        Code chạy ngay trong trình duyệt.
        {s.id === "typescript" &&
          " Kiểu TypeScript được bỏ đi trước khi chạy, nên các kiểm tra đánh giá hành vi của code chứ không kiểm tra kiểu."}
      </p>
      <div className="mt-10 space-y-10">
        {exercises.map((ex) => (
          <ExercisePanel key={ex.id} subjectId={s.id} exercise={ex} />
        ))}
      </div>
    </main>
  );
}
