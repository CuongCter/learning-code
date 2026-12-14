import type { CareerPath, SubjectKind, SubjectManifest } from "./types.ts";
import { typescript } from "../subjects/typescript/manifest.ts";
import { javascript } from "../subjects/javascript/manifest.ts";
import { react } from "../subjects/react/manifest.ts";
import { tuDuyLapTrinh } from "../subjects/tu-duy-lap-trinh/manifest.ts";
import { baoMat } from "../subjects/bao-mat/manifest.ts";
import { kiemThu } from "../subjects/kiem-thu/manifest.ts";
import { apiRest } from "../subjects/api-rest/manifest.ts";
import { mangHttp } from "../subjects/mang-http/manifest.ts";
import { terminal } from "../subjects/terminal/manifest.ts";
import { git } from "../subjects/git/manifest.ts";
import { webCoBan } from "../subjects/web-co-ban/manifest.ts";
import { languageOutlines } from "../subjects/languages.ts";
import { foundationOutlines } from "../subjects/foundations.ts";
import { techOutlines } from "../subjects/techs.ts";
import { careerPaths } from "../paths/paths.ts";

/**
 * Môn có nội dung đầy đủ nằm ở thư mục riêng (subjects/<môn>).
 * Môn mới chỉ có sườn nằm trong languages.ts, foundations.ts, techs.ts.
 * Khi viết xong một môn, xoá nó khỏi file sườn và thêm vào danh sách này.
 */
const subjects: SubjectManifest[] = [
  typescript,
  webCoBan,
  javascript,
  react,
  tuDuyLapTrinh,
  baoMat,
  kiemThu,
  apiRest,
  mangHttp,
  terminal,
  git,
  ...languageOutlines,
  ...foundationOutlines,
  ...techOutlines,
];

export function getSubjects(): SubjectManifest[] {
  return subjects;
}

export function getSubject(id: string): SubjectManifest | undefined {
  return subjects.find((s) => s.id === id);
}

export function getSubjectsByKind(kind: SubjectKind): SubjectManifest[] {
  return subjects.filter((s) => s.kind === kind);
}

/** Môn đã có ít nhất một bài đọc được. */
export function isReady(s: SubjectManifest): boolean {
  return s.lessons.some((l) => !l.soon);
}

export function getReadySubjects(): SubjectManifest[] {
  return subjects.filter(isReady);
}

export function getPaths(): CareerPath[] {
  return careerPaths;
}

export function getPath(id: string): CareerPath | undefined {
  return careerPaths.find((p) => p.id === id);
}

/** Các lộ trình có chứa môn này. */
export function getPathsForSubject(subjectId: string): CareerPath[] {
  return careerPaths.filter((p) =>
    p.stages.some((st) => st.items.some((it) => it.subjectId === subjectId)),
  );
}
