"use client";

import { useState } from "react";
import { exerciseKey, useProgress } from "@/core/progress/ProgressProvider";
import { runExercise } from "@/core/runner/run";
import type { SandboxResult } from "@/core/runner/sandbox";
import type { CodeExercise } from "@/core/types";
import { RichText } from "./RichText";

export function ExercisePanel({
  subjectId,
  exercise,
}: {
  subjectId: string;
  exercise: CodeExercise;
}) {
  const { solved, markSolved } = useProgress();
  const [code, setCode] = useState(exercise.starter);
  const [result, setResult] = useState<SandboxResult | null>(null);
  const [running, setRunning] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [saveError, setSaveError] = useState(false);

  const isSolved = solved.has(exerciseKey(subjectId, exercise.id));
  const passed = result?.results.filter((r) => r.ok).length ?? 0;
  const allPassed =
    !!result && !result.error && result.results.length > 0 && passed === result.results.length;

  async function run() {
    setRunning(true);
    setSaveError(false);
    const r = await runExercise(code, exercise.tests);
    setResult(r);
    setRunning(false);
    const ok = !r.error && r.results.length > 0 && r.results.every((t) => t.ok);
    if (ok) {
      try {
        await markSolved(subjectId, exercise.id);
      } catch (e) {
        console.error(e);
        setSaveError(true);
      }
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      void run();
    } else if (e.key === "Tab" && !e.shiftKey) {
      // Giữ Tab để thụt lề thay vì rời khỏi ô soạn thảo.
      e.preventDefault();
      const el = e.currentTarget;
      const { selectionStart: s, selectionEnd: end } = el;
      setCode(code.slice(0, s) + "  " + code.slice(end));
      requestAnimationFrame(() => el.setSelectionRange(s + 2, s + 2));
    }
  }

  return (
    <section className="border-t border-line pt-8 first:border-t-0 first:pt-0">
      <h2 className="flex items-center gap-3 text-xl font-semibold">
        {exercise.title}
        {isSolved && (
          <span className="rounded-full bg-green-600/15 px-2.5 py-0.5 text-xs font-semibold text-green-700 dark:text-green-400">
            Đã giải
          </span>
        )}
      </h2>
      <p className="mt-2 font-serif text-lg leading-relaxed text-muted">
        <RichText text={exercise.prompt} />
      </p>

      <label className="sr-only" htmlFor={`code-${exercise.id}`}>
        Code bài {exercise.title}
      </label>
      <textarea
        id={`code-${exercise.id}`}
        value={code}
        onChange={(e) => setCode(e.target.value)}
        onKeyDown={onKeyDown}
        spellCheck={false}
        rows={Math.min(18, Math.max(6, code.split("\n").length + 1))}
        className="mt-4 w-full resize-y rounded-md border border-line bg-surface p-4 font-mono text-sm leading-relaxed focus:outline-2 focus:outline-accent"
      />

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          onClick={() => void run()}
          disabled={running}
          className="rounded-md bg-[var(--subject,var(--accent))] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
        >
          {running ? "Đang chạy..." : "Chạy và kiểm tra"}
        </button>
        <span className="text-xs text-muted">Ctrl+Enter để chạy</span>
        <button
          onClick={() => setCode(exercise.starter)}
          className="text-sm text-muted underline-offset-2 hover:text-ink hover:underline"
        >
          Đặt lại
        </button>
        {exercise.hint && (
          <button
            onClick={() => setShowHint((v) => !v)}
            aria-expanded={showHint}
            className="text-sm text-muted underline-offset-2 hover:text-ink hover:underline"
          >
            {showHint ? "Ẩn gợi ý" : "Xem gợi ý"}
          </button>
        )}
      </div>

      {showHint && exercise.hint && (
        <p className="mt-3 border-l-3 border-[var(--subject,var(--accent))] pl-3 text-sm text-muted">
          <RichText text={exercise.hint} />
        </p>
      )}

      {result && (
        <div className="mt-5" aria-live="polite">
          {result.error ? (
            <p role="alert" className="rounded-md bg-red-600/10 p-3 font-mono text-sm text-red-700 dark:text-red-400">
              {result.error}
            </p>
          ) : (
            <>
              <p className="text-sm font-semibold">
                {allPassed
                  ? "Đạt tất cả các kiểm tra."
                  : `Đạt ${passed}/${result.results.length} kiểm tra.`}
              </p>
              <ul className="mt-2 space-y-1.5 text-sm">
                {result.results.map((r, i) => (
                  <li key={i} className="flex gap-2">
                    <span aria-hidden>{r.ok ? "✓" : "✗"}</span>
                    <span>
                      <span className="sr-only">{r.ok ? "Đạt: " : "Chưa đạt: "}</span>
                      {r.name}
                      {!r.ok && r.error && <span className="block text-muted">{r.error}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
          {result.logs.length > 0 && (
            <pre className="mt-3 overflow-x-auto rounded-md border border-line bg-surface p-3 font-mono text-xs">
              {result.logs.join("\n")}
            </pre>
          )}
          {saveError && (
            <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">
              Không lưu được kết quả. Kiểm tra kết nối và quyền ghi Firestore.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
