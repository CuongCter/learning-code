"use client";

import { lessonKey, useProgress } from "@/core/progress/ProgressProvider";

/** Thanh tiến độ bài học của một môn. */
export function SubjectProgress({
  subjectId,
  lessonIds,
}: {
  subjectId: string;
  lessonIds: string[];
}) {
  const { done, ready } = useProgress();
  const total = lessonIds.length;
  const count = lessonIds.filter((id) => done.has(lessonKey(subjectId, id))).length;
  const pct = total ? Math.round((count / total) * 100) : 0;

  return (
    <div className="mt-2">
      <div
        role="progressbar"
        aria-label="Tiến độ bài học"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        className="h-1.5 w-full overflow-hidden rounded-full bg-line"
      >
        <div
          className="h-full rounded-full bg-[var(--subject,var(--accent))] transition-[width] duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="mt-1 text-xs text-muted">
        {ready ? `${count}/${total} bài đã học` : "Đang tải tiến độ..."}
      </p>
    </div>
  );
}
