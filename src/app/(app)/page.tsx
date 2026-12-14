import Link from "next/link";
import { getSubjects } from "@/core/registry";

export default function Dashboard() {
  const subjects = getSubjects();
  return (
    <main className="mx-auto w-full max-w-4xl p-8">
      <h1 className="text-3xl font-semibold">Tổng quan</h1>
      <p className="mt-2 text-zinc-500">Chọn một môn để tiếp tục học.</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {subjects.map((s) => (
          <li key={s.id}>
            <Link
              href={`/learn/${s.id}`}
              className="block rounded-lg border border-zinc-200 p-4 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
            >
              <div className="text-lg font-medium">
                {s.icon} {s.title}
              </div>
              <div className="mt-1 text-sm text-zinc-500">{s.description}</div>
              <div className="mt-3 text-xs text-zinc-500">
                {s.lessons.length} bài · {s.cards.length} thẻ · {s.quizzes.length} câu hỏi
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
