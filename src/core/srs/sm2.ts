/** Thuật toán SM-2 (logic thuần, không import gì để dễ test). */

export interface CardState {
  /** Hệ số dễ, tối thiểu 1.3 */
  ease: number;
  /** Khoảng cách tới lần ôn kế tiếp, tính theo ngày */
  interval: number;
  /** Số lần nhớ đúng liên tiếp */
  reps: number;
  /** Số lần quên */
  lapses: number;
  /** Thời điểm cần ôn (ms epoch) */
  dueAt: number;
}

export type Grade = "again" | "hard" | "good" | "easy";

/** Điểm chất lượng 0-5 của SM-2 ứng với từng nút. */
const QUALITY: Record<Grade, number> = { again: 1, hard: 3, good: 4, easy: 5 };

export const newCardState = (): CardState => ({
  ease: 2.5,
  interval: 0,
  reps: 0,
  lapses: 0,
  dueAt: 0,
});

/** Thẻ chưa có trạng thái là thẻ mới, luôn tới hạn. */
export function isDue(state: CardState | undefined, now: number): boolean {
  return !state || state.dueAt <= now;
}

/** Đầu ngày (giờ địa phương) sau `days` ngày kể từ `now`, để thẻ tới hạn từ sáng hôm đó. */
function startOfDayPlus(now: number, days: number): number {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d.getTime();
}

export function reviewCard(state: CardState, grade: Grade, now: number): CardState {
  const q = QUALITY[grade];
  const ease = Math.max(1.3, state.ease + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));

  if (q < 3) {
    // Quên: học lại từ đầu, cho ôn lại ngay trong phiên.
    return { ease, interval: 0, reps: 0, lapses: state.lapses + 1, dueAt: now };
  }

  const interval =
    state.reps === 0 ? 1 : state.reps === 1 ? 6 : Math.round(state.interval * ease);
  return {
    ease,
    interval,
    reps: state.reps + 1,
    lapses: state.lapses,
    dueAt: startOfDayPlus(now, interval),
  };
}
