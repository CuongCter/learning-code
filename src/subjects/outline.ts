import type { SubjectKind, SubjectLevel, SubjectManifest } from "../core/types.ts";

/** Một chặng: phần tử đầu là tên chặng, các phần tử sau là tên bài. */
export type StageSpec = [title: string, ...lessons: string[]];

export interface OutlineSpec {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  kind: SubjectKind;
  level: SubjectLevel;
  usedFor: string[];
  prerequisites?: string[];
  stages: StageSpec[];
}

/** Bỏ dấu tiếng Việt và đổi về dạng kebab-case để làm id. */
export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Tạo manifest "có sườn": đủ chặng và tên bài, chưa có nội dung.
 * Khi viết bài thật cho một môn, chuyển môn đó sang thư mục riêng như typescript.
 */
export function outline(spec: OutlineSpec): SubjectManifest {
  const used = new Set<string>();
  const unique = (base: string) => {
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    return id;
  };

  const lessons: SubjectManifest["lessons"] = [];
  const roadmap: SubjectManifest["roadmap"] = spec.stages.map(([title, ...names]) => {
    const lessonIds = names.map((name) => {
      const id = unique(slugify(name));
      lessons.push({ id, title: name, slug: id, soon: true });
      return id;
    });
    return { id: slugify(title), title, lessonIds };
  });

  return {
    id: spec.id,
    title: spec.title,
    description: spec.description,
    icon: spec.icon,
    color: spec.color,
    kind: spec.kind,
    level: spec.level,
    usedFor: spec.usedFor,
    prerequisites: spec.prerequisites ?? [],
    supports: [],
    roadmap,
    lessons,
    cards: [],
    quizzes: [],
  };
}
