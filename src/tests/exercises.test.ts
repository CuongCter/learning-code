import assert from "node:assert/strict";
import { test } from "node:test";
import { transform } from "sucrase";
import { runInSandbox } from "../core/runner/sandbox.ts";
import { typescript } from "../subjects/typescript/manifest.ts";

/** Lời giải mẫu: dùng để đảm bảo test của bài tập đúng và có thể đạt được. */
const SOLUTIONS: Record<string, string> = {
  "tinh-tong": "function tinhTong(a: number, b: number): number { return a + b; }",
  "la-so-chan": "function laSoChan(n: number): boolean { return n % 2 === 0; }",
  "dem-tu": `function demTu(chuoi: string): number {
    const s = chuoi.trim();
    return s === "" ? 0 : s.split(/\\s+/).length;
  }`,
  "loc-diem-cao": `interface HocSinh { ten: string; diem: number }
  function locDiemCao(ds: HocSinh[], nguong: number): string[] {
    return ds.filter((h) => h.diem >= nguong).map((h) => h.ten);
  }`,
};

const js = (ts: string) => transform(ts, { transforms: ["typescript"] }).code;

for (const ex of typescript.exercises ?? []) {
  test(`bài "${ex.title}": lời giải mẫu đạt mọi test`, () => {
    assert.ok(SOLUTIONS[ex.id], `thiếu lời giải mẫu cho ${ex.id}`);
    const r = runInSandbox(js(SOLUTIONS[ex.id]), ex.tests);
    assert.equal(r.error, undefined);
    assert.ok(r.results.length > 0);
    assert.deepEqual(
      r.results.filter((x) => !x.ok),
      [],
    );
  });

  test(`bài "${ex.title}": code khởi đầu chưa đạt`, () => {
    const r = runInSandbox(js(ex.starter), ex.tests);
    const allPass = !r.error && r.results.length > 0 && r.results.every((x) => x.ok);
    assert.equal(allPass, false);
  });
}

test("id câu quiz và đáp án hợp lệ", () => {
  const ids = new Set<string>();
  for (const q of typescript.quizzes) {
    assert.ok(!ids.has(q.id), `trùng id ${q.id}`);
    ids.add(q.id);
    assert.ok(q.answerIndex >= 0 && q.answerIndex < q.options.length, `đáp án sai ở ${q.id}`);
  }
});
