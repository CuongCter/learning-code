"use client";

import { collection, doc, onSnapshot, setDoc } from "firebase/firestore";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/core/auth/AuthProvider";
import { db } from "@/core/firebase/client";
import { useProgress } from "@/core/progress/ProgressProvider";
import { isDue, newCardState, reviewCard, type CardState, type Grade } from "./sm2";

/** Số thẻ mới tối đa đưa vào mỗi phiên ôn. */
export const NEW_CARDS_PER_SESSION = 10;

export interface CardRef {
  subjectId: string;
  cardId: string;
}

/** Khoá thẻ, cũng là id document: users/{uid}/cards/{subjectId}__{cardId} */
export const cardKey = (subjectId: string, cardId: string) => `${subjectId}__${cardId}`;

interface CardsState {
  states: ReadonlyMap<string, CardState>;
  ready: boolean;
  /** Khoá các thẻ cần ôn: thẻ tới hạn trước, rồi tối đa N thẻ mới */
  dueKeys: string[];
  grade: (subjectId: string, cardId: string, grade: Grade) => Promise<void>;
}

const CardsContext = createContext<CardsState | null>(null);

export function CardsProvider({
  cards,
  children,
}: {
  cards: CardRef[];
  children: React.ReactNode;
}) {
  const { user } = useAuth();
  const { recordActivity } = useProgress();
  const uid = user?.uid;
  const [states, setStates] = useState<ReadonlyMap<string, CardState>>(new Map());
  const [ready, setReady] = useState(false);
  // Thời điểm hiện tại, cập nhật mỗi phút để thẻ tới hạn tự xuất hiện khi đang mở app.
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!uid) return;
    return onSnapshot(
      collection(db, "users", uid, "cards"),
      (snap) => {
        setStates(
          new Map(
            snap.docs.map((d) => {
              const { ease, interval, reps, lapses, dueAt } = d.data();
              return [d.id, { ease, interval, reps, lapses, dueAt } as CardState];
            }),
          ),
        );
        setReady(true);
      },
      (err) => console.error("Không đọc được trạng thái thẻ:", err),
    );
  }, [uid]);

  const grade = useCallback(
    async (subjectId: string, cardId: string, g: Grade) => {
      if (!uid) return;
      const key = cardKey(subjectId, cardId);
      const next = reviewCard(states.get(key) ?? newCardState(), g, Date.now());
      await setDoc(doc(db, "users", uid, "cards", key), {
        subjectId,
        cardId,
        ...next,
      });
      await recordActivity();
    },
    [uid, states, recordActivity],
  );

  const value = useMemo<CardsState>(() => {
    const due: string[] = [];
    const fresh: string[] = [];
    for (const c of cards) {
      const key = cardKey(c.subjectId, c.cardId);
      const s = states.get(key);
      if (!s) fresh.push(key);
      else if (isDue(s, now)) due.push(key);
    }
    return {
      states,
      ready: uid ? ready : false,
      dueKeys: [...due, ...fresh.slice(0, NEW_CARDS_PER_SESSION)],
      grade,
    };
  }, [cards, states, ready, uid, grade, now]);

  return <CardsContext.Provider value={value}>{children}</CardsContext.Provider>;
}

export function useCards(): CardsState {
  const ctx = useContext(CardsContext);
  if (!ctx) throw new Error("useCards phải nằm trong <CardsProvider>");
  return ctx;
}
