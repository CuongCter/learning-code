"use client";

import { useState } from "react";
import { lessonKey, useProgress } from "@/core/progress/ProgressProvider";

export function LessonDoneButton({
  subjectId,
  lessonId,
}: {
  subjectId: string;
  lessonId: string;
}) {
  const { done, toggleLesson } = useProgress();
  const [error, setError] = useState(false);
  const isDone = done.has(lessonKey(subjectId, lessonId));

  async function onClick() {
    setError(false);
    try {
      await toggleLesson(subjectId, lessonId);
    } catch (e) {
      console.error(e);
      setError(true);
    }
  }

  return (
    <div>
      <button
        onClick={onClick}
        aria-pressed={isDone}
        className={`rounded-md px-4 py-2.5 text-sm font-semibold transition-colors ${
          isDone
            ? "border border-line bg-surface text-ink hover:bg-ink/[0.04]"
            : "bg-[var(--subject,var(--accent))] text-white hover:opacity-90"
        }`}
      >
        {isDone ? "Đã học, bấm để bỏ đánh dấu" : "Đánh dấu đã học"}
      </button>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">
          Không lưu được. Kiểm tra kết nối và quyền ghi Firestore rồi thử lại.
        </p>
      )}
    </div>
  );
}
