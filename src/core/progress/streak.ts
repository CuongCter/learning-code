/** Logic thuần (không import gì) để dễ test. Ngày được biểu diễn dạng "YYYY-MM-DD" theo giờ địa phương. */

export function dayKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/**
 * Số ngày liên tiếp có hoạt động, tính lùi từ hôm nay.
 * Nếu hôm nay chưa học nhưng hôm qua có học thì chuỗi vẫn còn (chưa bị ngắt).
 */
export function computeStreak(days: ReadonlySet<string>, today: Date = new Date()): number {
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
