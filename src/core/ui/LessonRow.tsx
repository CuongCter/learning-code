"use client";

import Link from "next/link";
import { lessonKey, useProgress } from "@/core/progress/ProgressProvider";

export function LessonRow({
  subjectId,
  lessonId,
  title,
  minutes,
  soon,
}: {
  subjectId: string;
  lessonId: string;
  title: string;
  minutes?: number;
  soon?: boolean;
}) {
  const { done } = useProgress();
  const isDone = done.has(lessonKey(subjectId, lessonId));

  if (soon) {
    return (
      <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm text-muted">
        <span className="flex items-center gap-2.5">
          <span aria-hidden className="h-4 w-4 shrink-0 rounded-full border border-dashed border-line" />
          <span>{title}</span>
        </span>
        <span className="shrink-0">Sắp có</span>
      </div>
    );
  }

  return (
    <Link
      href={`/learn/${subjectId}/${lessonId}`}
      className="flex items-center justify-between gap-4 px-4 py-3 text-sm hover:bg-ink/[0.04]"
    >
      <span className="flex items-center gap-2.5">
        <span
          aria-hidden
          className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border text-[10px] leading-none ${
            isDone
              ? "border-transparent bg-[var(--subject,var(--accent))] text-white"
              : "border-line"
          }`}
        >
          {isDone ? "✓" : ""}
        </span>
        <span>{title}</span>
        {isDone && <span className="sr-only">(đã học)</span>}
      </span>
      {minutes && <span className="shrink-0 text-muted">{minutes} phút</span>}
    </Link>
  );
}
