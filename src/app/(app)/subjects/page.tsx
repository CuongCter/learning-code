import Link from "next/link";
import type { CSSProperties } from "react";
import { KIND_LABEL, LEVEL_LABEL, SPINE_HEIGHT } from "@/core/catalog";
import { getSubjectsByKind, isReady } from "@/core/registry";
import type { SubjectManifest } from "@/core/types";

export const metadata = { title: "Môn học" };

function SubjectList({ items }: { items: SubjectManifest[] }) {
  return (
    <ul className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
      {items.map((s) => (
        <li
          key={s.id}
          className="border-l-4 pl-4"
          style={{ borderColor: s.color, "--subject": s.color } as CSSProperties}
        >
          <Link href={`/learn/${s.id}`} className="font-semibold hover:underline">
            {s.title}
          </Link>
          <p className="mt-0.5 text-sm text-muted">{s.description}</p>
          <p className="mt-1 text-xs text-muted">
            {LEVEL_LABEL[s.level]}. {isReady(s) ? `${s.lessons.length} bài` : "Sắp có bài"}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function SubjectsPage() {
  const languages = getSubjectsByKind("language");
  const foundations = getSubjectsByKind("foundation");
  const techs = getSubjectsByKind("tech");

  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-10 md:px-10 md:py-14">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Môn học</h1>
      <p className="mt-3 max-w-prose font-serif text-lg leading-relaxed text-muted">
        Chưa biết chọn gì? Xem{" "}
        <Link href="/paths" className="text-accent underline underline-offset-4">
          lộ trình theo nghề
        </Link>{" "}
        để biết nên học môn nào trước.
      </p>

      <section aria-labelledby="languages" className="mt-12">
        <h2 id="languages" className="text-xl font-semibold">
          {KIND_LABEL.language}
        </h2>
        <p className="mt-1 text-sm text-muted">
          Sách càng cao thì ngôn ngữ càng đòi hỏi nhiều. Gáy tô đặc đã có bài, gáy viền màu đang được soạn.
        </p>
        <ul className="mt-6 flex flex-wrap items-end gap-x-5 gap-y-8 border-b-[3px] border-ink/80 px-2">
          {languages.map((s) => (
            <li key={s.id}>
              <Link
                href={`/learn/${s.id}`}
                className="group block"
                style={{ "--subject": s.color } as CSSProperties}
                aria-label={`${s.title}, ${LEVEL_LABEL[s.level].toLowerCase()}, ${
                  isReady(s) ? "đã có bài" : "sắp có bài"
                }`}
              >
                <span
                  className={`spine ${isReady(s) ? "" : "spine-soon"}`}
                  style={{ "--h": SPINE_HEIGHT[s.level] } as CSSProperties}
                >
                  <span className="font-mono text-sm font-semibold">{s.icon}</span>
                  <span className="spine-title">{s.title}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <SubjectList items={languages} />
      </section>

      <section aria-labelledby="foundations" className="mt-16">
        <h2 id="foundations" className="text-xl font-semibold">
          {KIND_LABEL.foundation}
        </h2>
        <p className="mt-1 max-w-prose text-sm text-muted">
          Học để hiểu bài của các môn khác. Mỗi lộ trình nói rõ môn nền nào cần học và vì sao.
        </p>
        <SubjectList items={foundations} />
      </section>

      <section aria-labelledby="techs" className="mt-16">
        <h2 id="techs" className="text-xl font-semibold">
          {KIND_LABEL.tech}
        </h2>
        <p className="mt-1 max-w-prose text-sm text-muted">
          Dùng ngôn ngữ để làm một việc cụ thể, như dựng giao diện hay huấn luyện mô hình.
        </p>
        <SubjectList items={techs} />
      </section>
    </main>
  );
}
