import type { SubjectManifest } from "@/core/types";

export const typescript: SubjectManifest = {
  id: "typescript",
  title: "TypeScript",
  description: "Hệ thống kiểu của TypeScript, từ cơ bản đến nâng cao.",
  icon: "TS",
  color: "#3178c6",
  supports: ["lesson", "flashcard", "quiz"],
  roadmap: [{ id: "basics", title: "Cơ bản", lessonIds: ["intro"] }],
  lessons: [{ id: "intro", title: "Giới thiệu", slug: "intro", minutes: 5 }],
  cards: [
    {
      id: "c1",
      front: "`unknown` khác `any` thế nào?",
      back: "`unknown` buộc phải thu hẹp kiểu trước khi dùng; `any` tắt kiểm tra kiểu.",
    },
  ],
  quizzes: [
    {
      id: "q1",
      prompt: "Từ khoá nào khai báo hằng số?",
      options: ["let", "const", "var"],
      answerIndex: 1,
    },
  ],
};
