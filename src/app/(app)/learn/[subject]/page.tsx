import { notFound } from "next/navigation";
import { getSubject, getSubjects } from "@/core/registry";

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
  return (
    <main className="mx-auto w-full max-w-3xl p-8">
      <h1 className="text-3xl font-semibold">{s.title}</h1>
      <p className="mt-2 text-zinc-500">{s.description}</p>
      <h2 className="mt-8 text-xl font-medium">Bài học</h2>
      <ul className="mt-2 list-disc pl-6">
        {s.lessons.map((l) => (
          <li key={l.id}>{l.title}</li>
        ))}
      </ul>
    </main>
  );
}
