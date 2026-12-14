"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { cardKey, useCards } from "@/core/srs/CardsProvider";
import type { Grade } from "@/core/srs/sm2";
import { RichText } from "./RichText";

export interface ReviewCard {
  subjectId: string;
  subjectTitle: string;
  color?: string;
  cardId: string;
  front: string;
  back: string;
}

const GRADES: { grade: Grade; label: string; hint: string }[] = [
  { grade: "again", label: "Quên", hint: "Ôn lại ngay" },
  { grade: "hard", label: "Khó", hint: "Nhớ nhưng vất vả" },
  { grade: "good", label: "Tốt", hint: "Nhớ được" },
  { grade: "easy", label: "Dễ", hint: "Nhớ ngay" },
];

export function ReviewSession({ cards }: { cards: ReviewCard[] }) {
  const { ready, dueKeys } = useCards();
  if (!ready) return <p className="text-muted">Đang tải thẻ...</p>;
  // Chốt hàng đợi lúc bắt đầu phiên (qua giá trị khởi tạo) để dữ liệu realtime không đổi thẻ đang ôn.
  return <Session cards={cards} initialQueue={dueKeys} />;
}

function Session({ cards, initialQueue }: { cards: ReviewCard[]; initialQueue: string[] }) {
  const { grade } = useCards();
  const [queue, setQueue] = useState<string[]>(initialQueue);
  const [reviewed, setReviewed] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [error, setError] = useState(false);

  const byKey = new Map(cards.map((c) => [cardKey(c.subjectId, c.cardId), c]));
  const currentKey = queue[0];
  const card = currentKey ? byKey.get(currentKey) : undefined;

  const answer = useCallback(
    async (g: Grade) => {
      if (!card) return;
      setError(false);
      try {
        await grade(card.subjectId, card.cardId, g);
      } catch (e) {
        console.error(e);
        setError(true);
        return;
      }
      setQueue((q) => {
        const [first, ...rest] = q;
        return g === "again" ? [...rest, first] : rest; // thẻ quên quay lại cuối hàng đợi
      });
      if (g !== "again") setReviewed((n) => n + 1);
      setRevealed(false);
    },
    [card, grade],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!card) return;
      if (!revealed && (e.key === " " || e.key === "Enter")) {
        e.preventDefault();
        setRevealed(true);
      } else if (revealed && ["1", "2", "3", "4"].includes(e.key)) {
        void answer(GRADES[Number(e.key) - 1].grade);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [card, revealed, answer]);

  if (!card) {
    return (
      <div>
        <p className="text-xl font-semibold">
          {reviewed > 0 ? `Xong rồi, bạn đã ôn ${reviewed} thẻ.` : "Hôm nay không có thẻ cần ôn."}
        </p>
        <p className="mt-2 font-serif text-lg text-muted">
          Thẻ đã ôn sẽ quay lại đúng ngày, dựa trên mức bạn nhớ.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink hover:opacity-90"
        >
          Về tổng quan
        </Link>
      </div>
    );
  }

  return (
    <div style={{ "--subject": card.color ?? "var(--accent)" } as CSSProperties}>
      <p className="flex items-center gap-2 text-sm text-muted">
        <span aria-hidden className="h-3 w-1.5 rounded-full bg-[var(--subject)]" />
        {card.subjectTitle}
        <span className="ml-auto" aria-live="polite">
          Còn {queue.length} thẻ
        </span>
      </p>

      <div className="mt-4 min-h-56 rounded-lg border border-line bg-surface p-6 md:p-8">
        <p className="font-serif text-2xl leading-snug">
          <RichText text={card.front} />
        </p>
        {revealed && (
          <p className="mt-6 border-t border-line pt-6 font-serif text-xl leading-relaxed text-muted">
            <RichText text={card.back} />
          </p>
        )}
      </div>

      {revealed ? (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {GRADES.map((g, i) => (
            <button
              key={g.grade}
              onClick={() => void answer(g.grade)}
              className="rounded-md border border-line bg-surface px-3 py-3 text-left hover:bg-ink/[0.04]"
            >
              <span className="block text-sm font-semibold">
                {g.label} <span className="font-normal text-muted">({i + 1})</span>
              </span>
              <span className="block text-xs text-muted">{g.hint}</span>
            </button>
          ))}
        </div>
      ) : (
        <button
          onClick={() => setRevealed(true)}
          className="mt-5 rounded-md bg-[var(--subject)] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
        >
          Hiện đáp án <span className="font-normal opacity-80">(Space)</span>
        </button>
      )}

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-600 dark:text-red-400">
          Không lưu được kết quả. Kiểm tra kết nối và quyền ghi Firestore rồi thử lại.
        </p>
      )}
    </div>
  );
}
