import assert from "node:assert/strict";
import { test } from "node:test";
import { transform } from "sucrase";
import { runInSandbox } from "./sandbox.ts";

const run = (ts: string, tests: string) =>
  runInSandbox(transform(ts, { transforms: ["typescript"] }).code, tests);

test("code đúng thì mọi test đạt", () => {
  const r = run(
    "function cong(a: number, b: number): number { return a + b }",
    'test("1+2", () => assert(cong(1, 2) === 3));',
  );
  assert.equal(r.error, undefined);
  assert.deepEqual(r.results, [{ name: "1+2", ok: true }]);
});

test("code sai thì test báo lỗi kèm thông báo", () => {
  const r = run(
    "function cong(a: number, b: number): number { return a - b }",
    'test("1+2", () => assert(cong(1, 2) === 3, "cong(1, 2) phải bằng 3"));',
  );
  assert.equal(r.results[0].ok, false);
  assert.equal(r.results[0].error, "cong(1, 2) phải bằng 3");
});

test("thu console.log vào logs", () => {
  const r = run('console.log("xin chào", { a: 1 });', "");
  assert.deepEqual(r.logs, ['xin chào {"a":1}']);
});

test("lỗi cú pháp được báo, không ném ra ngoài", () => {
  const r = runInSandbox("function (", "");
  assert.ok(r.error);
});

test("lỗi chạy ngoài test được báo", () => {
  const r = run("throw new Error('hỏng');", "");
  assert.equal(r.error, "hỏng");
});

test("một test sai không làm dừng các test sau", () => {
  const r = run(
    "const f = (n: number) => n * 2;",
    'test("a", () => assert(f(1) === 3)); test("b", () => assert(f(2) === 4));',
  );
  assert.deepEqual(
    r.results.map((x) => x.ok),
    [false, true],
  );
});
