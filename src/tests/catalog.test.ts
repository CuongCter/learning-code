import assert from "node:assert/strict";
import { test } from "node:test";
import { getSubjects, getPaths, getPathsForSubject } from "../core/registry.ts";
import { slugify } from "../subjects/outline.ts";

const subjects = getSubjects();
const ids = new Set(subjects.map((s) => s.id));

test("id môn học không trùng và là kebab-case", () => {
  assert.equal(ids.size, subjects.length);
  for (const s of subjects) assert.match(s.id, /^[a-z0-9]+(-[a-z0-9]+)*$/, s.id);
});

test("id bài học trong mỗi môn không trùng, mọi bài trong chặng đều tồn tại", () => {
  for (const s of subjects) {
    const lessonIds = s.lessons.map((l) => l.id);
    assert.equal(new Set(lessonIds).size, lessonIds.length, `trùng id bài ở ${s.id}`);
    for (const st of s.roadmap)
      for (const id of st.lessonIds) assert.ok(lessonIds.includes(id), `${s.id}: thiếu bài ${id}`);
    assert.ok(s.roadmap.length > 0, `${s.id} chưa có chặng`);
  }
});

test("môn tiên quyết tồn tại và không có vòng lặp", () => {
  for (const s of subjects)
    for (const p of s.prerequisites) assert.ok(ids.has(p), `${s.id} cần môn không tồn tại: ${p}`);

  const visiting = new Set<string>();
  const done = new Set<string>();
  const visit = (id: string) => {
    if (done.has(id)) return;
    assert.ok(!visiting.has(id), `vòng lặp tiên quyết qua ${id}`);
    visiting.add(id);
    for (const p of subjects.find((s) => s.id === id)!.prerequisites) visit(p);
    visiting.delete(id);
    done.add(id);
  };
  subjects.forEach((s) => visit(s.id));
});

test("lộ trình chỉ trỏ tới môn có thật, không lặp môn", () => {
  const paths = getPaths();
  assert.equal(paths.length, 11);
  for (const p of paths) {
    const seen = new Set<string>();
    for (const st of p.stages)
      for (const it of st.items) {
        assert.ok(ids.has(it.subjectId), `${p.id}: môn không tồn tại ${it.subjectId}`);
        assert.ok(!seen.has(it.subjectId), `${p.id}: lặp môn ${it.subjectId}`);
        seen.add(it.subjectId);
      }
  }
});

test("lộ trình xếp môn tiên quyết trước môn cần nó", () => {
  for (const p of getPaths()) {
    const order = new Map<string, number>();
    p.stages.forEach((st, i) => st.items.forEach((it) => order.set(it.subjectId, i)));
    for (const [id, stage] of order)
      for (const pre of subjects.find((s) => s.id === id)!.prerequisites) {
        const preStage = order.get(pre);
        if (preStage !== undefined)
          assert.ok(preStage <= stage, `${p.id}: ${pre} phải đứng trước ${id}`);
      }
  }
});

test("mọi môn đều thuộc ít nhất một lộ trình", () => {
  for (const s of subjects) {
    if (s.id === "typescript") continue;
    assert.ok(getPathsForSubject(s.id).length > 0, `${s.id} không nằm trong lộ trình nào`);
  }
});

test("slugify bỏ dấu tiếng Việt", () => {
  assert.equal(slugify("Đọc và ghi file"), "doc-va-ghi-file");
  assert.equal(slugify("C++ và STL"), "c-va-stl");
});
