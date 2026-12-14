"use client";

import {
  collection,
  deleteDoc,
  doc,
  documentId,
  increment,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/core/auth/AuthProvider";
import { db } from "@/core/firebase/client";
import { computeStreak, dayKey } from "./streak";

/**
 * Dữ liệu trên Firestore (tất cả dưới users/{uid}):
 *   lessonProgress/{subjectId}__{lessonId}  { subjectId, lessonId, doneAt }
 *   stats/{YYYY-MM-DD}                      { date, count }   số hoạt động trong ngày
 */
export const lessonKey = (subjectId: string, lessonId: string) =>
  `${subjectId}__${lessonId}`;

interface ProgressState {
  /** Tập các khoá bài đã học (xem lessonKey) */
  done: ReadonlySet<string>;
  toggleLesson: (subjectId: string, lessonId: string) => Promise<void>;
  /** Số ngày liên tiếp có học */
  streak: number;
  /** Số hoạt động hôm nay (bài học, thẻ ôn, quiz...) */
  todayCount: number;
  /** false cho tới khi nhận dữ liệu đầu tiên */
  ready: boolean;
  /** Ghi nhận một hoạt động học để tính streak */
  recordActivity: (delta?: number) => Promise<void>;
}

const ProgressContext = createContext<ProgressState | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const uid = user?.uid;
  const [done, setDone] = useState<ReadonlySet<string>>(new Set());
  const [days, setDays] = useState<ReadonlyMap<string, number>>(new Map());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!uid) return;
    const unsubLessons = onSnapshot(
      collection(db, "users", uid, "lessonProgress"),
      (snap) => {
        setDone(new Set(snap.docs.map((d) => d.id)));
        setReady(true);
      },
      (err) => console.error("Không đọc được tiến độ bài học:", err),
    );
    const unsubStats = onSnapshot(
      query(collection(db, "users", uid, "stats"), orderBy(documentId(), "desc"), limit(400)),
      (snap) => setDays(new Map(snap.docs.map((d) => [d.id, Number(d.data().count) || 0]))),
      (err) => console.error("Không đọc được thống kê:", err),
    );
    return () => {
      unsubLessons();
      unsubStats();
    };
  }, [uid]);

  const recordActivity = useCallback(
    async (delta = 1) => {
      if (!uid) return;
      const date = dayKey();
      await setDoc(
        doc(db, "users", uid, "stats", date),
        { date, count: increment(delta) },
        { merge: true },
      );
    },
    [uid],
  );

  const toggleLesson = useCallback(
    async (subjectId: string, lessonId: string) => {
      if (!uid) return;
      const key = lessonKey(subjectId, lessonId);
      const ref = doc(db, "users", uid, "lessonProgress", key);
      if (done.has(key)) {
        await deleteDoc(ref);
      } else {
        await setDoc(ref, { subjectId, lessonId, doneAt: serverTimestamp() });
        await recordActivity();
      }
    },
    [uid, done, recordActivity],
  );

  const value = useMemo<ProgressState>(() => {
    const active = new Set([...days].filter(([, n]) => n > 0).map(([k]) => k));
    return {
      done: uid ? done : new Set(),
      toggleLesson,
      streak: computeStreak(active),
      todayCount: days.get(dayKey()) ?? 0,
      ready: uid ? ready : false,
      recordActivity,
    };
  }, [uid, done, days, ready, toggleLesson, recordActivity]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressState {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress phải nằm trong <ProgressProvider>");
  return ctx;
}
