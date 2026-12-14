"use client";

import Link from "next/link";
import { lessonKey, useDoneLessons } from "@/core/progress/localProgress";

export function LessonRow({
  subjectId,
  lessonId,
  title,
  minutes,
}: {
  subjectId: string;
  lessonId: string;
  title: string;
  minutes?: number;
}) {
  const { done } = useDoneLessons();
  const isDone = done.has(lessonKey(subjectId, lessonId));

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
