"use client";

import { doc, increment, onSnapshot, serverTimestamp, setDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { useAuth } from "@/core/auth/AuthProvider";
import { db } from "@/core/firebase/client";

/**
 * users/{uid}/quizResults/{subjectId}
 *   lastScore, total, bestScore, attempts, wrongIds (câu sai ở lần gần nhất), updatedAt
 */
export interface QuizResult {
  lastScore: number;
  total: number;
  bestScore: number;
  attempts: number;
  wrongIds: string[];
}

/** undefined = đang tải, null = chưa làm lần nào */
export function useQuizResult(subjectId: string): QuizResult | null | undefined {
  const { user } = useAuth();
  const uid = user?.uid;
  const [result, setResult] = useState<QuizResult | null | undefined>(undefined);

  useEffect(() => {
    if (!uid) return;
    return onSnapshot(
      doc(db, "users", uid, "quizResults", subjectId),
      (snap) => setResult(snap.exists() ? (snap.data() as QuizResult) : null),
      (err) => console.error("Không đọc được kết quả quiz:", err),
    );
  }, [uid, subjectId]);

  return uid ? result : undefined;
}

export async function saveQuizResult(
  uid: string,
  subjectId: string,
  score: number,
  total: number,
  wrongIds: string[],
  previousBest: number,
) {
  await setDoc(
    doc(db, "users", uid, "quizResults", subjectId),
    {
      lastScore: score,
      total,
      bestScore: Math.max(previousBest, score),
      attempts: increment(1),
      wrongIds,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}
