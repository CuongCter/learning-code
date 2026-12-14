"use client";

import { useProgress } from "@/core/progress/ProgressProvider";

export function StreakLine() {
  const { streak, todayCount, ready } = useProgress();
  if (!ready) return <p className="mt-3 h-5 text-sm text-muted" />;

  return (
    <p className="mt-3 text-sm text-muted">
      {streak > 0
        ? `Bạn đã học ${streak} ngày liên tiếp.`
        : "Học một bài hôm nay để bắt đầu chuỗi ngày học."}{" "}
      {todayCount > 0 && `Hôm nay: ${todayCount} hoạt động.`}
    </p>
  );
}
