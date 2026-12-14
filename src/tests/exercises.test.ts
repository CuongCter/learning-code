import assert from "node:assert/strict";
import { test } from "node:test";
import { transform } from "sucrase";
import { getSubjects } from "../core/registry.ts";
import { runInSandbox } from "../core/runner/sandbox.ts";
import { javascriptSolutions } from "./solutions/javascript.ts";
import { reactSolutions } from "./solutions/react.ts";
import { mangHttpSolutions } from "./solutions/mang-http.ts";
import { apiRestSolutions } from "./solutions/api-rest.ts";
import { kiemThuSolutions } from "./solutions/kiem-thu.ts";
import { baoMatSolutions } from "./solutions/bao-mat.ts";
import { tuDuyLapTrinhSolutions } from "./solutions/tu-duy-lap-trinh.ts";

/** Lời giải mẫu theo môn: dùng để đảm bảo test của bài tập đúng và có thể đạt được. */
const SOLUTIONS: Record<string, Record<string, string>> = {
  typescript: {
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
    "hien-thi-ket-qua": `type KetQua =
    | { loai: "thanh-cong"; du: string[] }
    | { loai: "loi"; thongBao: string }
    | { loai: "dang-tai" };
  function hienThi(kq: KetQua): string {
    switch (kq.loai) {
      case "thanh-cong": return kq.du.length === 0 ? "Không có dữ liệu" : kq.du.join(", ");
      case "loi": return "Lỗi: " + kq.thongBao;
      case "dang-tai": return "Đang tải...";
    }
  }`,
    "nhom-theo": `function nhomTheo<T>(ds: T[], khoa: (phanTu: T) => string): Record<string, T[]> {
    const kq: Record<string, T[]> = {};
    for (const p of ds) {
      const k = khoa(p);
      if (!kq[k]) kq[k] = [];
      kq[k].push(p);
    }
    return kq;
  }`,
  },
  javascript: javascriptSolutions,
  react: reactSolutions,
  "mang-http": mangHttpSolutions,
  "api-rest": apiRestSolutions,
  "kiem-thu": kiemThuSolutions,
  "bao-mat": baoMatSolutions,
  "tu-duy-lap-trinh": tuDuyLapTrinhSolutions,
};

const js = (ts: string) => transform(ts, { transforms: ["typescript"] }).code;

for (const s of getSubjects()) {
  const exercises = s.exercises ?? [];

  for (const ex of exercises) {
    const solution = SOLUTIONS[s.id]?.[ex.id];

    test(`${s.id} / "${ex.title}": lời giải mẫu đạt mọi test`, () => {
      assert.ok(solution, `thiếu lời giải mẫu cho ${s.id}/${ex.id}`);
      const r = runInSandbox(js(solution), ex.tests);
      assert.equal(r.error, undefined);
      assert.ok(r.results.length >= 3, "mỗi bài cần ít nhất 3 test");
      assert.deepEqual(
        r.results.filter((x) => !x.ok),
        [],
      );
    });

    test(`${s.id} / "${ex.title}": code khởi đầu chưa đạt`, () => {
      const r = runInSandbox(js(ex.starter), ex.tests);
      const allPass = !r.error && r.results.length > 0 && r.results.every((x) => x.ok);
      assert.equal(allPass, false);
    });

    test(`${s.id} / "${ex.title}": có gợi ý và đề bài rõ ràng`, () => {
      assert.ok(ex.hint && ex.hint.length > 15, "thiếu gợi ý");
      assert.ok(ex.prompt.length > 40, "đề bài quá ngắn");
    });
  }

  test(`${s.id}: id bài tập không trùng`, () => {
    const ids = exercises.map((e) => e.id);
    assert.equal(new Set(ids).size, ids.length);
  });

  test(`${s.id}: id câu quiz và đáp án hợp lệ`, () => {
    const ids = new Set<string>();
    for (const q of s.quizzes) {
      assert.ok(!ids.has(q.id), `trùng id ${q.id}`);
      ids.add(q.id);
      assert.ok(q.answerIndex >= 0 && q.answerIndex < q.options.length, `đáp án sai ở ${q.id}`);
    }
  });
}
