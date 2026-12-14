import assert from "node:assert/strict";
import { test } from "node:test";
import { isDue, newCardState, reviewCard } from "./sm2.ts";

const NOW = new Date(2026, 11, 14, 21, 30).getTime(); // tối 14/12/2026
const day = (offset: number) => new Date(2026, 11, 14 + offset).getTime(); // 0h

test("thẻ mới luôn tới hạn", () => {
  assert.equal(isDue(undefined, NOW), true);
  assert.equal(isDue(newCardState(), NOW), true);
});

test("nhớ đúng lần 1 và 2 cho khoảng 1 rồi 6 ngày", () => {
  const a = reviewCard(newCardState(), "good", NOW);
  assert.equal(a.interval, 1);
  assert.equal(a.reps, 1);
  assert.equal(a.dueAt, day(1));
  const b = reviewCard(a, "good", day(1));
  assert.equal(b.interval, 6);
  assert.equal(b.dueAt, day(7));
});

test("lần 3 nhân với hệ số dễ", () => {
  let s = newCardState();
  s = reviewCard(s, "good", NOW);
  s = reviewCard(s, "good", NOW);
  const c = reviewCard(s, "good", NOW);
  assert.equal(c.interval, Math.round(6 * s.ease));
});

test("quên thì reset chuỗi, tăng lapses và cho ôn lại ngay", () => {
  let s = reviewCard(newCardState(), "good", NOW);
  s = reviewCard(s, "again", NOW);
  assert.equal(s.reps, 0);
  assert.equal(s.interval, 0);
  assert.equal(s.lapses, 1);
  assert.equal(s.dueAt, NOW);
  assert.equal(isDue(s, NOW), true);
});

test("hệ số dễ tăng khi chọn dễ, giảm khi chọn khó, không dưới 1.3", () => {
  assert.ok(reviewCard(newCardState(), "easy", NOW).ease > 2.5);
  assert.ok(reviewCard(newCardState(), "hard", NOW).ease < 2.5);
  let s = newCardState();
  for (let i = 0; i < 30; i++) s = reviewCard(s, "again", NOW);
  assert.equal(s.ease, 1.3);
});

test("thẻ chưa tới ngày thì không tới hạn", () => {
  const s = reviewCard(newCardState(), "good", NOW);
  assert.equal(isDue(s, NOW), false);
  assert.equal(isDue(s, day(1)), true);
});
