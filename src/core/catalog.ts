import type { PathNeed, SubjectKind, SubjectLevel } from "./types.ts";

export const KIND_LABEL: Record<SubjectKind, string> = {
  language: "Ngôn ngữ lập trình",
  foundation: "Kiến thức nền",
  tech: "Công nghệ và framework",
};

export const LEVEL_LABEL: Record<SubjectLevel, string> = {
  1: "Dễ vào",
  2: "Vừa sức",
  3: "Đòi hỏi nhiều",
};

export const NEED_LABEL: Record<PathNeed, string> = {
  required: "Cần học",
  recommended: "Nên học",
};

/** Chiều cao gáy sách theo mức độ: sách khó thì dày và cao hơn. */
export const SPINE_HEIGHT: Record<SubjectLevel, string> = {
  1: "13.5rem",
  2: "15.5rem",
  3: "17.5rem",
};
