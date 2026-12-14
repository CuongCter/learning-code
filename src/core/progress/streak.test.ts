import assert from "node:assert/strict";
import { test } from "node:test";
import { computeStreak, dayKey } from "./streak.ts";

const today = new Date(2026, 11, 14); // 14/12/2026

test("dayKey dùng giờ địa phương và đệm số 0", () => {
  assert.equal(dayKey(new Date(2026, 0, 5)), "2026-01-05");
});

test("không có hoạt động thì streak = 0", () => {
  assert.equal(computeStreak(new Set(), today), 0);
});

test("đếm các ngày liên tiếp tới hôm nay", () => {
  const days = new Set(["2026-12-14", "2026-12-13", "2026-12-12", "2026-12-10"]);
  assert.equal(computeStreak(days, today), 3);
});

test("hôm nay chưa học nhưng hôm qua có thì chuỗi còn", () => {
  const days = new Set(["2026-12-13", "2026-12-12"]);
  assert.equal(computeStreak(days, today), 2);
});

test("bỏ lỡ hôm qua thì chuỗi về 0", () => {
  assert.equal(computeStreak(new Set(["2026-12-12"]), today), 0);
});

test("vượt qua ranh giới tháng", () => {
  const days = new Set(["2026-12-01", "2026-11-30", "2026-11-29"]);
  assert.equal(computeStreak(days, new Date(2026, 11, 1)), 3);
});
