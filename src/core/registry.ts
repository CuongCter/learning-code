import type { SubjectManifest } from "./types";
import { typescript } from "@/subjects/typescript/manifest";

/** Thêm môn mới: tạo thư mục subjects/<môn> rồi thêm 1 dòng vào đây. */
const subjects: SubjectManifest[] = [typescript];

export function getSubjects(): SubjectManifest[] {
  return subjects;
}

export function getSubject(id: string): SubjectManifest | undefined {
  return subjects.find((s) => s.id === id);
}
