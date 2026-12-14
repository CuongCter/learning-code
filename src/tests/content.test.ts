import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { getSubjects, isReady } from "../core/registry.ts";

/**
 * Thẩm định nội dung các môn đã có bài: kiểm tra những tiêu chuẩn đo được.
 * Chất lượng sư phạm vẫn cần người đọc, nhưng những lỗi cơ học thì máy bắt được.
 */
const MIN_WORDS = 450;
const MIN_CARDS = 15;
const MIN_QUIZZES = 20;

const ready = getSubjects().filter(isReady);

function read(subjectId: string, slug: string): string {
  const path = new URL(`../subjects/${subjectId}/content/${slug}.mdx`, import.meta.url);
  assert.ok(existsSync(path), `thiếu file ${subjectId}/${slug}.mdx`);
  return readFileSync(path, "utf8");
}

for (const s of ready) {
  test(`${s.id}: mọi bài đều có file, đủ dài và có tóm tắt`, () => {
    for (const l of s.lessons.filter((x) => !x.soon)) {
      const text = read(s.id, l.slug);
      const words = text.split(/\s+/).filter(Boolean).length;
      assert.ok(words >= MIN_WORDS || s.id === "typescript", `${l.id}: chỉ ${words} từ`);
      if (s.id !== "typescript") {
        assert.match(text, /^## Tóm tắt/m, `${l.id}: thiếu mục Tóm tắt`);
        assert.ok(l.minutes && l.minutes >= 5, `${l.id}: thiếu số phút đọc`);
      }
    }
  });

  test(`${s.id}: khối code đều ghi ngôn ngữ và có ví dụ trong mỗi bài`, () => {
    for (const l of s.lessons.filter((x) => !x.soon)) {
      const text = read(s.id, l.slug);
      const fences = [...text.matchAll(/^```(.*)$/gm)];
      assert.ok(fences.length >= 2, `${l.id}: chưa có ví dụ code`);
      // Cặp đóng mở: các dòng ``` ở vị trí lẻ là dòng đóng, không có ngôn ngữ.
      fences.forEach((m, i) => {
        if (i % 2 === 0) assert.ok(m[1].trim().length > 0, `${l.id}: khối code thiếu ngôn ngữ`);
      });
      assert.equal(fences.length % 2, 0, `${l.id}: khối code không đóng`);
    }
  });

  test(`${s.id}: minh hoạ không chứa script và không có chỗ trống bỏ sót`, () => {
    for (const l of s.lessons.filter((x) => !x.soon)) {
      const text = read(s.id, l.slug);
      const ngoaiCode = text.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
      for (const demo of ngoaiCode.split("<Demo").slice(1)) {
        const khung = demo.slice(0, demo.search(/\n\/>|\/>\s*\n/) + 1 || undefined);
        if (/<script/i.test(khung)) {
          assert.match(khung, /\bscripts\b/, `${l.id}: Demo có <script> nhưng thiếu prop scripts`);
        }
      }
      assert.ok(!/<script/i.test(ngoaiCode.split("<Demo").shift() ?? ""), `${l.id}: <script> nằm ngoài Demo`);
      assert.ok(!/\b(TODO|FIXME|lorem ipsum)\b/i.test(text), `${l.id}: còn chữ giữ chỗ`);
    }
  });

  test(`${s.id}: thẻ và quiz đạt số lượng tối thiểu, id không trùng`, () => {
    if (s.id === "typescript") return;
    assert.ok(s.cards.length >= MIN_CARDS, `${s.id}: ${s.cards.length} thẻ`);
    assert.ok(s.quizzes.length >= MIN_QUIZZES, `${s.id}: ${s.quizzes.length} câu`);
    for (const list of [s.cards, s.quizzes]) {
      const ids = list.map((x) => x.id);
      assert.equal(new Set(ids).size, ids.length, `${s.id}: id trùng`);
    }
  });

  test(`${s.id}: quiz hợp lệ, có giải thích và đáp án đúng không dồn một vị trí`, () => {
    if (s.id === "typescript") return;
    const counts = new Map<number, number>();
    for (const q of s.quizzes) {
      assert.ok(q.options.length >= 3, `${q.id}: ít hơn 3 lựa chọn`);
      assert.equal(new Set(q.options).size, q.options.length, `${q.id}: lựa chọn trùng nhau`);
      assert.ok(q.answerIndex >= 0 && q.answerIndex < q.options.length, `${q.id}: đáp án sai`);
      assert.ok(q.explanation && q.explanation.length > 15, `${q.id}: thiếu giải thích`);
      counts.set(q.answerIndex, (counts.get(q.answerIndex) ?? 0) + 1);
    }
    const max = Math.max(...counts.values());
    assert.ok(max / s.quizzes.length <= 0.6, `${s.id}: đáp án dồn vào một vị trí (${max}/${s.quizzes.length})`);
    assert.ok(counts.size >= 3, `${s.id}: đáp án chỉ rơi vào ${counts.size} vị trí`);
  });

  test(`${s.id}: thẻ có mặt trước và sau đủ ý`, () => {
    for (const c of s.cards) {
      assert.ok(c.front.trim().endsWith("?"), `${c.id}: mặt trước nên là câu hỏi`);
      assert.ok(c.back.length >= 12, `${c.id}: mặt sau quá ngắn`);
    }
  });

  test(`${s.id}: mỗi bài nằm đúng một lần trong chương trình học`, () => {
    const counts = new Map<string, number>();
    for (const st of s.roadmap) for (const id of st.lessonIds) counts.set(id, (counts.get(id) ?? 0) + 1);
    for (const l of s.lessons) assert.equal(counts.get(l.id), 1, `${l.id}: nằm ${counts.get(l.id) ?? 0} lần`);
  });
}
