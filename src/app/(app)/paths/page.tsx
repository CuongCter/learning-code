import Link from "next/link";
import type { CSSProperties } from "react";
import { getPaths, getSubject } from "@/core/registry";

export const metadata = { title: "Lộ trình" };

export default function PathsPage() {
  const paths = getPaths();
  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-10 md:px-10 md:py-14">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Lộ trình</h1>
      <p className="mt-3 max-w-prose font-serif text-lg leading-relaxed text-muted">
        Chọn công việc bạn muốn làm. Mỗi lộ trình xếp sẵn các môn theo thứ tự nên học, kèm lý do cho từng môn.
      </p>

      <ul className="mt-10 divide-y divide-line border-y border-line">
        {paths.map((p) => {
          const items = p.stages.flatMap((st) => st.items);
          const readyCount = items.filter((it) =>
            getSubject(it.subjectId)?.lessons.some((l) => !l.soon),
          ).length;
          return (
            <li key={p.id} style={{ "--path": p.color } as CSSProperties}>
              <Link
                href={`/paths/${p.id}`}
                className="grid gap-x-8 gap-y-3 py-6 hover:bg-ink/[0.03] md:grid-cols-[13rem_1fr] md:px-3"
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-[var(--path)] font-mono text-sm font-semibold text-white"
                  >
                    {p.icon}
                  </span>
                  <span className="text-lg font-semibold">{p.title}</span>
                </div>
                <div>
                  <p className="max-w-prose text-muted">{p.summary}</p>
                  <p className="mt-2 text-sm text-muted">
                    {p.stages.length} chặng, {items.length} môn, khoảng {p.duration}.{" "}
                    {readyCount > 0 ? `${readyCount} môn đã có bài.` : "Các môn đang được soạn."}
                  </p>
                  <div aria-hidden className="mt-3 flex items-center">
                    {p.stages.map((st, i) => (
                      <span key={st.id} className="flex items-center">
                        {i > 0 && <span className="h-[3px] w-4 bg-[var(--path)]" />}
                        <span className="h-3 w-3 rounded-full border-[3px] border-[var(--path)] bg-paper" />
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
