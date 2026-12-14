"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { useAuth } from "@/core/auth/AuthProvider";
import { useProgress } from "@/core/progress/ProgressProvider";
import { saveQuizResult, useQuizResult } from "@/core/quiz/quizResults";
import type { QuizQuestion } from "@/core/types";
import { RichText } from "./RichText";

export function QuizRunner({
  subjectId,
  subjectTitle,
  color,
  questions,
}: {
  subjectId: string;
  subjectTitle: string;
  color?: string;
  questions: QuizQuestion[];
}) {
  const { user } = useAuth();
  const { recordActivity } = useProgress();
  const previous = useQuizResult(subjectId);

  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);
  const [saveError, setSaveError] = useState(false);

  const total = questions.length;
  const score = total - wrongIds.length;
  const q = questions[index];
  const answered = picked !== null;

  function choose(i: number) {
    if (answered) return;
    setPicked(i);
    if (i !== q.answerIndex) setWrongIds((w) => [...w, q.id]);
  }

  async function next() {
    if (index + 1 < total) {
      setIndex(index + 1);
      setPicked(null);
      return;
    }
    setFinished(true);
    if (!user) return;
    try {
      await saveQuizResult(user.uid, subjectId, score, total, wrongIds, previous?.bestScore ?? 0);
      await recordActivity();
    } catch (e) {
      console.error(e);
      setSaveError(true);
    }
  }

  function restart() {
    setIndex(0);
    setPicked(null);
    setWrongIds([]);
    setFinished(false);
    setSaveError(false);
  }

  const style = { "--subject": color ?? "var(--accent)" } as CSSProperties;

  if (finished) {
    const wrong = questions.filter((x) => wrongIds.includes(x.id));
    return (
      <div style={style}>
        <p className="text-2xl font-bold">
          Bạn đúng {score}/{total} câu.
        </p>
        {previous && previous.attempts > 0 && (
          <p className="mt-1 text-sm text-muted">Điểm cao nhất trước đó: {previous.bestScore}/{previous.total}</p>
        )}
        {wrong.length > 0 ? (
          <>
            <h2 className="mt-8 font-semibold">Các câu cần xem lại</h2>
            <ul className="mt-3 space-y-4">
              {wrong.map((w) => (
                <li key={w.id} className="rounded-md border border-line bg-surface p-4 text-sm">
                  <p className="font-medium"><RichText text={w.prompt} /></p>
                  <p className="mt-1 text-muted">
                    Đáp án đúng: <RichText text={w.options[w.answerIndex]} />
                  </p>
                  {w.explanation && <p className="mt-1 text-muted"><RichText text={w.explanation} /></p>}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="mt-6 font-serif text-lg text-muted">Không sai câu nào.</p>
        )}
        {saveError && (
          <p role="alert" className="mt-4 text-sm text-red-600 dark:text-red-400">
            Không lưu được kết quả. Kiểm tra kết nối và quyền ghi Firestore.
          </p>
        )}
        <div className="mt-8 flex gap-3">
          <button
            onClick={restart}
            className="rounded-md bg-[var(--subject)] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
          >
            Làm lại
          </button>
          <Link
            href={`/learn/${subjectId}`}
            className="rounded-md border border-line px-4 py-2.5 text-sm font-semibold hover:bg-ink/[0.04]"
          >
            Quay lại {subjectTitle}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={style}>
      <p className="text-sm text-muted" aria-live="polite">
        Câu {index + 1}/{total}
      </p>
      <h2 className="mt-3 font-serif text-2xl leading-snug">
        <RichText text={q.prompt} />
      </h2>

      <ul className="mt-6 space-y-3">
        {q.options.map((opt, i) => {
          const isRight = i === q.answerIndex;
          const state = !answered
            ? "border-line hover:bg-ink/[0.04]"
            : isRight
              ? "border-green-600 bg-green-600/10"
              : i === picked
                ? "border-red-600 bg-red-600/10"
                : "border-line opacity-60";
          return (
            <li key={i}>
              <button
                onClick={() => choose(i)}
                disabled={answered}
                className={`flex w-full items-center justify-between gap-3 rounded-md border bg-surface px-4 py-3 text-left text-sm ${state}`}
              >
                <span><RichText text={opt} /></span>
                {answered && isRight && <span className="font-semibold">Đúng</span>}
                {answered && !isRight && i === picked && <span className="font-semibold">Sai</span>}
              </button>
            </li>
          );
        })}
      </ul>

      {answered && (
        <div className="mt-5">
          {q.explanation && (
            <p className="font-serif text-lg leading-relaxed text-muted">
              <RichText text={q.explanation} />
            </p>
          )}
          <button
            onClick={() => void next()}
            className="mt-4 rounded-md bg-[var(--subject)] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
          >
            {index + 1 < total ? "Câu tiếp theo" : "Xem kết quả"}
          </button>
        </div>
      )}
    </div>
  );
}
