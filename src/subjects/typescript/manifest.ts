import type { SubjectManifest } from "@/core/types";

export const typescript: SubjectManifest = {
  id: "typescript",
  title: "TypeScript",
  description: "Hệ thống kiểu của TypeScript, từ cơ bản đến nâng cao.",
  icon: "TS",
  color: "#3178c6",
  kind: "language",
  level: 2,
  usedFor: ["Web", "Frontend", "Backend"],
  prerequisites: ["javascript"],
  supports: ["lesson", "flashcard", "quiz", "exercise"],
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
      id: "q-const",
      prompt: "Từ khoá nào khai báo hằng số trong TypeScript?",
      options: ["`let`", "`const`", "`var`"],
      answerIndex: 1,
    },
    {
      id: "q-erasure",
      prompt: "Kiểu của TypeScript được kiểm tra vào lúc nào?",
      options: ["Lúc chạy chương trình", "Lúc biên dịch", "Lúc cài đặt gói"],
      answerIndex: 1,
      explanation: "Sau khi biên dịch, kiểu bị bỏ đi và chỉ còn JavaScript thường.",
    },
    {
      id: "q-infer",
      prompt: "Với `let diem = 9;`, TypeScript suy ra kiểu nào cho `diem`?",
      options: ["`any`", "`number`", "`9`"],
      answerIndex: 1,
      explanation: "`let` cho phép gán lại nên kiểu được mở rộng thành `number`. Với `const` kiểu sẽ là literal `9`.",
    },
    {
      id: "q-optional",
      prompt: "Trong `{ ten: string; email?: string }`, `email` có kiểu gì khi đọc?",
      options: ["`string`", "`string | undefined`", "`never`"],
      answerIndex: 1,
    },
    {
      id: "q-unknown",
      prompt: "Điều nào đúng về `unknown`?",
      options: [
        "Dùng được như `any`, không cần kiểm tra",
        "Phải thu hẹp kiểu trước khi dùng",
        "Chỉ nhận giá trị `null`",
      ],
      answerIndex: 1,
      explanation: "`unknown` an toàn hơn `any` vì buộc bạn kiểm tra, ví dụ bằng `typeof`.",
    },
    {
      id: "q-union",
      prompt: "`type A = \"x\" | \"y\"` cho phép gán giá trị nào?",
      options: ["`\"z\"`", "`\"x\"`", "Bất kỳ chuỗi nào"],
      answerIndex: 1,
    },
    {
      id: "q-tsc",
      prompt: "Lệnh nào tạo file cấu hình `tsconfig.json`?",
      options: ["`npx tsc --init`", "`npm init ts`", "`tsc --config`"],
      answerIndex: 0,
    },
  ],
  exercises: [
    {
      id: "tinh-tong",
      title: "Tính tổng",
      prompt: "Viết hàm `tinhTong(a, b)` trả về tổng của hai số.",
      starter: "function tinhTong(a: number, b: number): number {\n  // viết code ở đây\n}\n",
      tests: `
test("tinhTong(1, 2) = 3", () => assert(tinhTong(1, 2) === 3, "Nhận " + tinhTong(1, 2)));
test("tinhTong(-5, 5) = 0", () => assert(tinhTong(-5, 5) === 0, "Nhận " + tinhTong(-5, 5)));
test("tinhTong(0.5, 0.25) = 0.75", () => assert(tinhTong(0.5, 0.25) === 0.75));
`,
      hint: "Dùng `return a + b;`",
    },
    {
      id: "la-so-chan",
      title: "Số chẵn",
      prompt: "Viết hàm `laSoChan(n)` trả về `true` nếu `n` là số chẵn, ngược lại `false`.",
      starter: "function laSoChan(n: number): boolean {\n  // viết code ở đây\n}\n",
      tests: `
test("4 là số chẵn", () => assert(laSoChan(4) === true));
test("7 không là số chẵn", () => assert(laSoChan(7) === false));
test("0 là số chẵn", () => assert(laSoChan(0) === true));
test("-3 không là số chẵn", () => assert(laSoChan(-3) === false, "Số âm lẻ cũng phải trả về false"));
`,
      hint: "Toán tử `%` cho phần dư. Chú ý `-3 % 2` bằng `-1`, không phải `1`.",
    },
    {
      id: "dem-tu",
      title: "Đếm từ",
      prompt:
        "Viết hàm `demTu(chuoi)` đếm số từ trong chuỗi. Các từ cách nhau bởi một hoặc nhiều khoảng trắng; chuỗi rỗng hoặc chỉ có khoảng trắng cho kết quả `0`.",
      starter: "function demTu(chuoi: string): number {\n  // viết code ở đây\n}\n",
      tests: `
test("chuỗi ba từ", () => assert(demTu("xin chào bạn") === 3));
test("nhiều khoảng trắng", () => assert(demTu("  a   b  ") === 2, "Nhận " + demTu("  a   b  ")));
test("chuỗi rỗng là 0", () => assert(demTu("") === 0, "Nhận " + demTu("")));
test("chỉ khoảng trắng là 0", () => assert(demTu("   ") === 0, "Nhận " + demTu("   ")));
`,
      hint: "Dùng `chuoi.trim()`, kiểm tra rỗng, rồi `split(/\\s+/)`.",
    },
    {
      id: "loc-diem-cao",
      title: "Lọc điểm cao",
      prompt:
        "Viết hàm `locDiemCao(ds, nguong)` nhận mảng `{ ten, diem }` và trả về mảng tên của những người có điểm lớn hơn hoặc bằng `nguong`, giữ nguyên thứ tự.",
      starter:
        "interface HocSinh {\n  ten: string;\n  diem: number;\n}\n\nfunction locDiemCao(ds: HocSinh[], nguong: number): string[] {\n  // viết code ở đây\n}\n",
      tests: `
const ds = [{ ten: "An", diem: 9 }, { ten: "Bình", diem: 6 }, { ten: "Chi", diem: 8 }];
test("ngưỡng 8", () => assert(JSON.stringify(locDiemCao(ds, 8)) === '["An","Chi"]', "Nhận " + JSON.stringify(locDiemCao(ds, 8))));
test("ngưỡng 10 không ai đạt", () => assert(locDiemCao(ds, 10).length === 0));
test("mảng rỗng", () => assert(locDiemCao([], 5).length === 0));
`,
      hint: "Kết hợp `filter` rồi `map`.",
    },
  ],
};
