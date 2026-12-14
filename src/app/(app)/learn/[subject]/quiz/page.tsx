import Link from "next/link";
import { notFound } from "next/navigation";
import { getSubject, getSubjects } from "@/core/registry";
import { QuizRunner } from "@/core/ui/QuizRunner";

export function generateStaticParams() {
  return getSubjects()
    .filter((s) => s.quizzes.length > 0)
    .map((s) => ({ subject: s.id }));
}

export default async function QuizPage({
  params,
}: {
  params: Promise<{ subject: string }>;
}) {
  const { subject } = await params;
  const s = getSubject(subject);
  if (!s || s.quizzes.length === 0) notFound();

  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-10 md:px-10 md:py-14">
      <Link href={`/learn/${s.id}`} className="text-sm text-muted hover:text-ink hover:underline">
        Quay lại {s.title}
      </Link>
      <h1 className="mt-4 mb-8 text-3xl font-bold tracking-tight md:text-4xl">Quiz {s.title}</h1>
      <QuizRunner
        subjectId={s.id}
        subjectTitle={s.title}
        color={s.color}
        questions={s.quizzes}
      />
    </main>
  );
}
