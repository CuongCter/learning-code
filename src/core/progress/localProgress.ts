"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

/**
 * Lưu tạm tiến độ trong localStorage. Bước 4 sẽ thay phần lưu trữ bằng Firestore,
 * giữ nguyên giao diện hook này để các component không phải đổi.
 */
const KEY = "learning-code:done-lessons";
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

const getSnapshot = () => localStorage.getItem(KEY) ?? "[]";
const getServerSnapshot = () => "[]";

export const lessonKey = (subjectId: string, lessonId: string) =>
  `${subjectId}/${lessonId}`;

export function useDoneLessons() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const done = useMemo(() => {
    try {
      return new Set<string>(JSON.parse(raw));
    } catch {
      return new Set<string>();
    }
  }, [raw]);

  const toggle = useCallback((key: string) => {
    const next = new Set<string>(JSON.parse(getSnapshot()));
    if (next.has(key)) next.delete(key);
    else next.add(key);
    localStorage.setItem(KEY, JSON.stringify([...next]));
    listeners.forEach((l) => l());
  }, []);

  return { done, toggle };
}
