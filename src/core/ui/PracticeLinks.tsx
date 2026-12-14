"use client";

import Link from "next/link";
import { exerciseKey, useProgress } from "@/core/progress/ProgressProvider";
import { useQuizResult } from "@/core/quiz/quizResults";

/** Lối vào các hình thức luyện tập của một môn. */
export function PracticeLinks({
  subjectId,
  quizCount,
  exerciseIds,
}: {
  subjectId: string;
  quizCount: number;
  exerciseIds: string[];
}) {
  const quiz = useQuizResult(subjectId);
  const { solved } = useProgress();
  const solvedCount = exerciseIds.filter((id) => solved.has(exerciseKey(subjectId, id))).length;

  const item =
    "block rounded-md border border-line bg-surface px-4 py-3 hover:bg-ink/[0.04]";

  return (
    <div className="mt-14">
      <h2 className="text-xl font-semibold">Luyện tập</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {quizCount > 0 && (
          <li>
            <Link href={`/learn/${subjectId}/quiz`} className={item}>
              <span className="block font-semibold">Quiz</span>
              <span className="block text-sm text-muted">
                {quizCount} câu hỏi
                {quiz ? `, gần nhất ${quiz.lastScore}/${quiz.total}, cao nhất ${quiz.bestScore}/${quiz.total}` : ""}
              </span>
            </Link>
          </li>
        )}
        {exerciseIds.length > 0 && (
          <li>
            <Link href={`/learn/${subjectId}/practice`} className={item}>
              <span className="block font-semibold">Luyện code</span>
              <span className="block text-sm text-muted">
                Đã giải {solvedCount}/{exerciseIds.length} bài
              </span>
            </Link>
          </li>
        )}
      </ul>
    </div>
  );
}
