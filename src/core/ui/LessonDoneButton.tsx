"use client";

import { lessonKey, useDoneLessons } from "@/core/progress/localProgress";

export function LessonDoneButton({
  subjectId,
  lessonId,
}: {
  subjectId: string;
  lessonId: string;
}) {
  const { done, toggle } = useDoneLessons();
  const key = lessonKey(subjectId, lessonId);
  const isDone = done.has(key);

  return (
    <button
      onClick={() => toggle(key)}
      aria-pressed={isDone}
      className={`rounded-md px-4 py-2.5 text-sm font-semibold transition-colors ${
        isDone
          ? "border border-line bg-surface text-ink hover:bg-ink/[0.04]"
          : "bg-[var(--subject,var(--accent))] text-white hover:opacity-90"
      }`}
    >
      {isDone ? "Đã học, bấm để bỏ đánh dấu" : "Đánh dấu đã học"}
    </button>
  );
}
