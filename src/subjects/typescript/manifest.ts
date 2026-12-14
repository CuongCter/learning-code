import type { SubjectManifest } from "@/core/types";

export const typescript: SubjectManifest = {
  id: "typescript",
  title: "TypeScript",
  description: "Hệ thống kiểu của TypeScript, từ cơ bản đến nâng cao.",
  icon: "TS",
  color: "#3178c6",
  supports: ["lesson", "flashcard", "quiz"],
  roadmap: [
    { id: "basics", title: "Cơ bản", lessonIds: ["intro", "basic-types"] },
  ],
  lessons: [
    { id: "intro", title: "Giới thiệu", slug: "intro", minutes: 5 },
    { id: "basic-types", title: "Các kiểu cơ bản", slug: "basic-types", minutes: 8 },
  ],
  cards: [
    {
      id: "unknown-vs-any",
      front: "`unknown` khác `any` thế nào?",
      back: "`unknown` buộc phải thu hẹp kiểu trước khi dùng; `any` tắt kiểm tra kiểu.",
    },
    {
      id: "type-erasure",
      front: "Kiểu của TypeScript tồn tại lúc nào?",
      back: "Chỉ lúc biên dịch. Khi chạy, code đã thành JavaScript thường và không còn kiểu.",
    },
    {
      id: "inference",
      front: "`const ten = \"Lan\"` có cần viết `: string` không?",
      back: "Không. TypeScript suy luận kiểu từ giá trị gán. Chỉ viết kiểu khi cần ràng buộc rõ hơn.",
    },
    {
      id: "optional-prop",
      front: "Dấu `?` trong `{ email?: string }` nghĩa là gì?",
      back: "Thuộc tính tuỳ chọn: có thể không tồn tại, giá trị có kiểu `string | undefined`.",
    },
    {
      id: "union-literal",
      front: "`type TrangThai = \"a\" | \"b\"` gọi là gì?",
      back: "Union của các literal: giá trị chỉ được là một trong các chuỗi đã liệt kê.",
    },
    {
      id: "interface-vs-type",
      front: "Khi nào chỉ dùng được `type`, không dùng được `interface`?",
      back: "Khi cần union (`A | B`), kiểu tuple hoặc kiểu suy ra từ biểu thức khác.",
    },
    {
      id: "typeof-narrowing",
      front: "Làm sao thu hẹp `unknown` về `string`?",
      back: "Kiểm tra `typeof giaTri === \"string\"` rồi dùng trong nhánh `if` đó.",
    },
    {
      id: "tsc-init",
      front: "Lệnh nào tạo file `tsconfig.json`?",
      back: "`npx tsc --init`",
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
