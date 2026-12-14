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
    {
      id: "basics",
      title: "Cơ bản",
      lessonIds: ["intro", "basic-types", "functions", "objects"],
    },
    {
      id: "nang-cao",
      title: "Nâng cao",
      lessonIds: ["unions", "generics", "utility-types", "classes"],
    },
    {
      id: "thuc-te",
      title: "Thực tế",
      lessonIds: ["async-modules", "tsconfig-strict", "react-ts", "runtime-safety"],
    },
  ],
  lessons: [
    { id: "intro", title: "Giới thiệu TypeScript", slug: "intro", minutes: 9 },
    { id: "basic-types", title: "Các kiểu cơ bản", slug: "basic-types", minutes: 12 },
    { id: "functions", title: "Hàm có kiểu", slug: "functions", minutes: 10 },
    { id: "objects", title: "Đối tượng và interface", slug: "objects", minutes: 11 },
    { id: "unions", title: "Union và thu hẹp kiểu", slug: "unions", minutes: 12 },
    { id: "generics", title: "Generics", slug: "generics", minutes: 12 },
    { id: "utility-types", title: "Kiểu tiện ích và ánh xạ", slug: "utility-types", minutes: 12 },
    { id: "classes", title: "Class", slug: "classes", minutes: 10 },
    { id: "async-modules", title: "Bất đồng bộ và module", slug: "async-modules", minutes: 11 },
    { id: "tsconfig-strict", title: "tsconfig và chế độ strict", slug: "tsconfig-strict", minutes: 10 },
    { id: "react-ts", title: "TypeScript với React", slug: "react-ts", minutes: 13 },
    { id: "runtime-safety", title: "An toàn dữ liệu lúc chạy", slug: "runtime-safety", minutes: 12 },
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
    {
      id: "ts-why",
      front: "TypeScript giúp gì cho code hằng ngày?",
      back: "Bắt lỗi trước khi chạy, gợi ý code chính xác, sửa code lớn an toàn và kiểu đóng vai trò tài liệu sống.",
    },
    {
      id: "ts-noemit",
      front: "`tsc --noEmit` dùng để làm gì?",
      back: "Chỉ kiểm tra kiểu mà không ghi file JavaScript; thường chạy trong CI.",
    },
    {
      id: "ts-wrapper",
      front: "Nên dùng `string` hay `String`?",
      back: "Dùng `string` chữ thường; `String` là kiểu bao của đối tượng và hầu như không nên dùng.",
    },
    {
      id: "ts-const-literal",
      front: "Vì sao `const x = \"a\"` có kiểu `\"a\"` còn `let x = \"a\"` là `string`?",
      back: "`const` không đổi nên giữ kiểu literal; `let` có thể gán lại nên kiểu được mở rộng.",
    },
    {
      id: "ts-tuple",
      front: "Tuple là gì?",
      back: "Mảng độ dài cố định, mỗi vị trí có kiểu riêng, như `[string, number]`.",
    },
    {
      id: "ts-never",
      front: "Kiểu `never` biểu diễn điều gì?",
      back: "Không có giá trị nào: hàm luôn ném lỗi hoặc nhánh không thể xảy ra.",
    },
    {
      id: "ts-assert",
      front: "`as Kieu` có kiểm tra gì lúc chạy không?",
      back: "Không: chỉ là lời hứa với trình biên dịch; nếu sai, lỗi xảy ra lúc chạy.",
    },
    {
      id: "ts-annotate-where",
      front: "Nên chú thích kiểu ở đâu?",
      back: "Ở ranh giới: tham số hàm, kiểu trả về hàm công khai, dữ liệu từ ngoài; để suy luận bên trong.",
    },
    {
      id: "ts-optional-param",
      front: "Tham số tuỳ chọn của hàm viết thế nào và có kiểu gì bên trong?",
      back: "Thêm `?` sau tên (`loi?: string`); bên trong là `string | undefined`; phải đứng sau tham số bắt buộc.",
    },
    {
      id: "ts-fn-type",
      front: "Viết kiểu của hàm nhận hai số trả về số?",
      back: "`(a: number, b: number) => number`",
    },
    {
      id: "ts-contextual",
      front: "Vì sao `ds.map((x) => x * 2)` không cần ghi kiểu `x`?",
      back: "Kiểu của `x` được suy luận theo ngữ cảnh từ kiểu của mảng.",
    },
    {
      id: "ts-structural",
      front: "Kiểu cấu trúc (structural typing) là gì?",
      back: "Giá trị tương thích với một kiểu khi có đủ hình dạng cần thiết, không cần khai báo thuộc về kiểu đó.",
    },
    {
      id: "ts-excess",
      front: "Vì sao literal trực tiếp bị báo thuộc tính thừa?",
      back: "Vì thường là lỗi gõ sai; gán qua biến trung gian thì không bị kiểm tra này.",
    },
    {
      id: "ts-keyof",
      front: "`keyof T` cho kết quả gì?",
      back: "Union các tên thuộc tính của `T`.",
    },
    {
      id: "ts-asconst",
      front: "`as const` làm gì?",
      back: "Giữ nguyên giá trị literal và đánh dấu chỉ đọc thay vì mở rộng kiểu.",
    },
    {
      id: "ts-narrow",
      front: "Thu hẹp kiểu (narrowing) là gì?",
      back: "Dùng kiểm tra như `typeof`, `instanceof`, `in`, so sánh để TypeScript biết kiểu cụ thể hơn trong một nhánh.",
    },
    {
      id: "ts-guard",
      front: "Hàm bảo vệ kiểu có chữ ký thế nào?",
      back: "Kiểu trả về dạng `x is Kieu`; nếu kiểm tra viết sai thì kiểu nói dối.",
    },
    {
      id: "ts-discriminated",
      front: "Union phân biệt là gì?",
      back: "Union mà mỗi thành viên có thuộc tính chung với giá trị literal khác nhau để thu hẹp kiểu.",
    },
    {
      id: "ts-exhaustive",
      front: "Kiểm tra đầy đủ bằng `never` giúp gì?",
      back: "Thêm thành viên mới vào union mà quên xử lý trong `switch` sẽ báo lỗi biên dịch.",
    },
    {
      id: "ts-generic",
      front: "Generics giải quyết vấn đề gì?",
      back: "Viết một hàm hoặc kiểu dùng cho nhiều kiểu mà vẫn giữ liên kết giữa đầu vào và đầu ra.",
    },
    {
      id: "ts-extends-constraint",
      front: "`T extends { length: number }` nghĩa là gì?",
      back: "T là kiểu bất kỳ miễn là có thuộc tính `length` kiểu số.",
    },
    {
      id: "ts-keyof-generic",
      front: "Hàm lấy thuộc tính an toàn dùng generics ra sao?",
      back: "`<T, K extends keyof T>(o: T, k: K): T[K]`: khoá phải thuộc `T` và kết quả có đúng kiểu thuộc tính.",
    },
    {
      id: "ts-partial",
      front: "`Partial<T>` làm gì?",
      back: "Biến mọi thuộc tính của `T` thành tuỳ chọn.",
    },
    {
      id: "ts-pick-omit",
      front: "`Pick` và `Omit` khác nhau thế nào?",
      back: "`Pick` chỉ giữ các khoá chọn; `Omit` loại bỏ các khoá chọn.",
    },
    {
      id: "ts-record",
      front: "`Record<K, V>` mô tả gì?",
      back: "Đối tượng có khoá thuộc `K` và mọi giá trị có kiểu `V`.",
    },
    {
      id: "ts-returntype",
      front: "`ReturnType<typeof f>` dùng khi nào?",
      back: "Lấy kiểu trả về của hàm có sẵn để không phải khai báo lại.",
    },
    {
      id: "ts-mapped",
      front: "Kiểu ánh xạ có dạng gì?",
      back: "`{ [K in keyof T]: ... }` duyệt qua từng khoá của `T` và biến đổi.",
    },
    {
      id: "ts-conditional",
      front: "Kiểu điều kiện hoạt động ra sao?",
      back: "`T extends U ? X : Y` chọn kiểu theo điều kiện; `infer` trích kiểu con.",
    },
    {
      id: "ts-private",
      front: "`private` trong TypeScript bảo vệ ở thời điểm nào?",
      back: "Chỉ lúc biên dịch; muốn riêng tư thật lúc chạy dùng `#truong`.",
    },
    {
      id: "ts-implements",
      front: "`implements` làm gì?",
      back: "Bắt class tuân theo hợp đồng của một interface.",
    },
    {
      id: "ts-abstract",
      front: "Class `abstract` dùng để làm gì?",
      back: "Không tạo trực tiếp được, chỉ để kế thừa và bắt class con cài đặt các method trừu tượng.",
    },
    {
      id: "ts-promise",
      front: "`async function f(): Promise<string>` nghĩa là gì?",
      back: "Hàm bất đồng bộ cuối cùng cho ra một chuỗi; `await f()` có kiểu `string`.",
    },
    {
      id: "ts-catch",
      front: "Biến trong `catch` có kiểu gì khi bật `strict`?",
      back: "`unknown`, vì JavaScript cho ném bất kỳ giá trị nào; phải thu hẹp trước khi dùng.",
    },
    {
      id: "ts-import-type",
      front: "`import type` dùng để làm gì?",
      back: "Báo import chỉ dùng cho kiểu, sẽ bị xoá hoàn toàn khi biên dịch.",
    },
    {
      id: "ts-types-pkg",
      front: "Gói `@types/...` là gì?",
      back: "Gói khai báo kiểu cộng đồng cho thư viện JavaScript không kèm kiểu.",
    },
    {
      id: "ts-strict",
      front: "Vì sao nên bật `strict`?",
      back: "Bật nhóm kiểm tra nghiêm ngặt như `strictNullChecks`, `noImplicitAny` để bắt lỗi sớm.",
    },
    {
      id: "ts-expect-error",
      front: "`@ts-expect-error` hơn `@ts-ignore` ở điểm nào?",
      back: "Báo lỗi khi dòng dưới không còn lỗi, nên chú thích thừa được dọn đi.",
    },
    {
      id: "ts-nounchecked",
      front: "`noUncheckedIndexedAccess` làm gì?",
      back: "Truy cập mảng hoặc chỉ mục cho kiểu `T | undefined`, bắt lỗi đọc ngoài biên.",
    },
    {
      id: "ts-react-props",
      front: "Cách viết kiểu props cho component React?",
      back: "Khai báo `interface` hoặc `type` rồi gán cho tham số destructure; không bắt buộc `React.FC`.",
    },
    {
      id: "ts-usestate",
      front: "Khi nào `useState` cần chỉ rõ kiểu bằng generics?",
      back: "Khi giá trị ban đầu không đủ thông tin: `null` hoặc mảng rỗng, như `useState<string[]>([])`.",
    },
    {
      id: "ts-event",
      front: "Kiểu sự kiện onChange của input?",
      back: "`ChangeEvent<HTMLInputElement>`",
    },
    {
      id: "ts-ref",
      front: "Vì sao `ref.current` có thể `null`?",
      back: "Phần tử chưa tồn tại lúc đầu nên kiểu là `HTMLElement | null`; dùng `?.` khi truy cập.",
    },
    {
      id: "ts-runtime",
      front: "Vì sao `as Kieu` với dữ liệu API nguy hiểm?",
      back: "Không kiểm tra gì lúc chạy; nếu API đổi hình dạng kiểu vẫn nói dối và lỗi nổ ở chỗ khác.",
    },
    {
      id: "ts-schema",
      front: "Lợi ích của schema như Zod?",
      back: "Một nguồn sự thật cho cả kiểm tra lúc chạy và kiểu TypeScript qua `z.infer`.",
    },
    {
      id: "ts-boundary",
      front: "Nguyên tắc kiểm tra dữ liệu ở biên?",
      back: "Kiểm tra một lần khi dữ liệu vào chương trình, rồi tin tưởng kiểu ở code bên trong.",
    },
    {
      id: "ts-satisfies",
      front: "`satisfies` khác `: Kieu` thế nào?",
      back: "Kiểm tra giá trị thoả kiểu nhưng vẫn giữ kiểu hẹp của nó, không mở rộng.",
    },
  ],
  quizzes: [
    {
      id: "q-const",
      prompt: "Từ khoá nào khai báo hằng số trong TypeScript?",
      options: ["`let`", "`var`", "`const`"],
      answerIndex: 2,
      explanation: "`const` không cho gán lại biến.",
    },
    {
      id: "q-erasure",
      prompt: "Kiểu của TypeScript được kiểm tra vào lúc nào?",
      options: ["Lúc biên dịch", "Lúc chạy chương trình", "Lúc cài đặt gói"],
      answerIndex: 0,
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
      options: ["`string`", "`never`", "`string | undefined`"],
      answerIndex: 2,
      explanation: "Thuộc tính tuỳ chọn có thể vắng mặt nên khi đọc có thể là `undefined`.",
    },
    {
      id: "q-unknown",
      prompt: "Điều nào đúng về `unknown`?",
      options: ["Dùng được như `any`, không cần kiểm tra", "Phải thu hẹp kiểu trước khi dùng", "Chỉ nhận giá trị `null`"],
      answerIndex: 1,
      explanation: "`unknown` an toàn hơn `any` vì buộc bạn kiểm tra, ví dụ bằng `typeof`.",
    },
    {
      id: "q-union",
      prompt: "`type A = \"x\" | \"y\"` cho phép gán giá trị nào?",
      options: ["`\"x\"`", "`\"z\"`", "Bất kỳ chuỗi nào"],
      answerIndex: 0,
      explanation: "Chỉ các literal có trong union.",
    },
    {
      id: "q-tsc",
      prompt: "Lệnh nào tạo file cấu hình `tsconfig.json`?",
      options: ["`npm init ts`", "`tsc --config`", "`npx tsc --init`"],
      answerIndex: 2,
      explanation: "`tsc --init` sinh tệp mẫu có chú thích.",
    },
    {
      id: "q-ts-1",
      prompt: "Điều nào TypeScript KHÔNG làm?",
      options: ["Kiểm tra dữ liệu từ API lúc chạy", "Báo lỗi gọi hàm sai tham số", "Gợi ý tên thuộc tính trong editor"],
      answerIndex: 0,
      explanation: "Kiểu bị xoá khi biên dịch nên không có kiểm tra lúc chạy.",
    },
    {
      id: "q-ts-2",
      prompt: "Kiểu `String` viết hoa nên dùng khi nào?",
      options: ["Luôn luôn", "Hầu như không bao giờ, dùng `string`", "Chỉ với số"],
      answerIndex: 1,
      explanation: "`String` là kiểu bao của đối tượng, không phải kiểu nguyên thuỷ.",
    },
    {
      id: "q-ts-3",
      prompt: "`const ds: number[] = [1]; ds.push(\"a\");` kết quả?",
      options: ["Chạy bình thường", "Tự đổi thành số", "Lỗi biên dịch"],
      answerIndex: 2,
      explanation: "Mảng chỉ nhận `number`.",
    },
    {
      id: "q-ts-4",
      prompt: "Với `strictNullChecks`, `let t: string = null;`?",
      options: ["Hợp lệ", "Báo lỗi", "Tự đổi thành rỗng"],
      answerIndex: 1,
      explanation: "Phải khai báo `string | null` nếu cho phép null.",
    },
    {
      id: "q-ts-5",
      prompt: "Hàm `function f(a: number, b?: number)` gọi `f(1)` có hợp lệ không?",
      options: ["Hợp lệ, `b` là `number | undefined`", "Lỗi thiếu đối số", "Hợp lệ, `b` là `0`"],
      answerIndex: 0,
      explanation: "Tham số có `?` là tuỳ chọn.",
    },
    {
      id: "q-ts-6",
      prompt: "Callback `(p, i, thua) => ...` truyền vào tham số kiểu `(p: number, i: number) => void`?",
      options: ["Hợp lệ", "Tự bỏ tham số thứ ba", "Lỗi: đòi nhiều tham số hơn"],
      answerIndex: 2,
      explanation: "Callback chỉ được nhận ít hơn hoặc bằng số tham số khai báo.",
    },
    {
      id: "q-ts-7",
      prompt: "Gọi `inTen({ ten: \"An\", tuoi: 20 })` với tham số kiểu `{ ten: string }` trực tiếp bằng literal?",
      options: ["Lỗi: thuộc tính thừa", "Hợp lệ", "Xoá `tuoi` tự động"],
      answerIndex: 0,
      explanation: "Literal trực tiếp bị kiểm tra thuộc tính thừa.",
    },
    {
      id: "q-ts-8",
      prompt: "Khi nào chỉ dùng được `type`, không dùng được `interface`?",
      options: ["Khi mô tả đối tượng", "Khi cần union", "Khi dùng `extends`"],
      answerIndex: 1,
      explanation: "`interface` chỉ mô tả hình dạng đối tượng.",
    },
    {
      id: "q-ts-9",
      prompt: "`typeof x === \"object\"` thu hẹp `x` thế nào về `null`?",
      options: ["Loại bỏ `null`", "Báo lỗi", "`null` vẫn lọt vào nhánh `object`"],
      answerIndex: 2,
      explanation: "Cần kiểm tra thêm `x !== null`.",
    },
    {
      id: "q-ts-10",
      prompt: "Union phân biệt cần có gì?",
      options: ["Mọi thành viên cùng thuộc tính", "Thuộc tính chung với giá trị literal khác nhau", "Kiểu `any`"],
      answerIndex: 1,
      explanation: "Thẻ phân biệt giúp thu hẹp bằng `switch`.",
    },
    {
      id: "q-ts-11",
      prompt: "Nhánh `default` dùng `never` để làm gì?",
      options: ["Báo lỗi khi quên xử lý thành viên mới của union", "Tăng tốc", "Xoá nhánh thừa"],
      answerIndex: 0,
      explanation: "Nếu còn thiếu một trường hợp, giá trị không còn là `never`.",
    },
    {
      id: "q-ts-12",
      prompt: "`function dau<T>(ds: T[]): T` với `dau([1, 2])` cho kiểu?",
      options: ["`any`", "`T`", "`number`"],
      answerIndex: 2,
      explanation: "`T` được suy ra từ đối số.",
    },
    {
      id: "q-ts-13",
      prompt: "`<T extends { length: number }>(x: T)` nhận được?",
      options: ["Chuỗi và mảng, không nhận `number`", "Mọi giá trị", "Chỉ chuỗi"],
      answerIndex: 0,
      explanation: "Chỉ kiểu có thuộc tính `length`.",
    },
    {
      id: "q-ts-14",
      prompt: "`layThuocTinh(nguoi, \"diaChi\")` khi `nguoi` không có `diaChi` với `K extends keyof T`?",
      options: ["Trả về `undefined`", "Lỗi biên dịch", "Trả về `any`"],
      answerIndex: 1,
      explanation: "Khoá phải thuộc `keyof T`.",
    },
    {
      id: "q-ts-15",
      prompt: "`Omit<NguoiDung, \"matKhauBam\">` dùng để làm gì?",
      options: ["Làm trường thành tuỳ chọn", "Xoá kiểu `NguoiDung`", "Tạo kiểu không lộ trường nhạy cảm"],
      answerIndex: 2,
      explanation: "Loại bỏ các khoá được chọn.",
    },
    {
      id: "q-ts-16",
      prompt: "`Partial<T>` phù hợp nhất cho?",
      options: ["Dữ liệu bắt buộc đầy đủ", "Dữ liệu cập nhật từng phần", "Mảng"],
      answerIndex: 1,
      explanation: "Mọi thuộc tính trở thành tuỳ chọn.",
    },
    {
      id: "q-ts-17",
      prompt: "`Record<\"a\" | \"b\", number>` yêu cầu gì?",
      options: ["Có đủ hai khoá a và b kiểu số", "Chỉ một khoá", "Khoá bất kỳ"],
      answerIndex: 0,
      explanation: "Khoá thuộc union, thiếu khoá thì báo lỗi.",
    },
    {
      id: "q-ts-18",
      prompt: "`Awaited<ReturnType<typeof f>>` với `f` là hàm `async` trả mảng số?",
      options: ["`Promise<number[]>`", "`unknown`", "`number[]`"],
      answerIndex: 2,
      explanation: "`Awaited` mở lớp `Promise`.",
    },
    {
      id: "q-ts-19",
      prompt: "`private` trong class TypeScript chặn truy cập lúc nào?",
      options: ["Lúc biên dịch", "Lúc chạy mọi trường hợp", "Không chặn"],
      answerIndex: 0,
      explanation: "Muốn riêng tư thật lúc chạy dùng `#truong`.",
    },
    {
      id: "q-ts-20",
      prompt: "`new XuLy()` với `XuLy` là class `abstract`?",
      options: ["Hợp lệ", "Lỗi biên dịch", "Trả về `null`"],
      answerIndex: 1,
      explanation: "Class trừu tượng chỉ để kế thừa.",
    },
    {
      id: "q-ts-21",
      prompt: "Biến lỗi trong `catch` có kiểu mặc định khi `strict`?",
      options: ["`Error`", "`string`", "`unknown`"],
      answerIndex: 2,
      explanation: "JavaScript cho ném bất kỳ giá trị nào.",
    },
    {
      id: "q-ts-22",
      prompt: "`as Sach` với kết quả `await ph.json()` có đảm bảo dữ liệu đúng không?",
      options: ["Có, kiểm tra lúc chạy", "Không, chỉ là lời hứa", "Có, nhờ `await`"],
      answerIndex: 1,
      explanation: "Kiểu bị xoá lúc chạy.",
    },
    {
      id: "q-ts-23",
      prompt: "Cài `lodash` thuần JavaScript, muốn có kiểu thì?",
      options: ["Cài thêm `@types/lodash`", "Đổi tên gói", "Không thể có kiểu"],
      answerIndex: 0,
      explanation: "`@types/...` chứa khai báo kiểu cộng đồng.",
    },
    {
      id: "q-ts-24",
      prompt: "`process.env.API_URL` có kiểu?",
      options: ["`string`", "`never`", "`string | undefined`"],
      answerIndex: 2,
      explanation: "Biến có thể không được đặt.",
    },
    {
      id: "q-ts-25",
      prompt: "Tuỳ chọn nào bật nhóm kiểm tra nghiêm ngặt?",
      options: ["`strict`", "`target`", "`noEmit`"],
      answerIndex: 0,
      explanation: "`strict: true` bật `strictNullChecks`, `noImplicitAny` và nhiều hơn.",
    },
    {
      id: "q-ts-26",
      prompt: "`@ts-expect-error` khi dòng dưới không còn lỗi?",
      options: ["Im lặng", "Báo lỗi để bạn dọn chú thích", "Bỏ qua mãi"],
      answerIndex: 1,
      explanation: "Khác `@ts-ignore` luôn im lặng.",
    },
    {
      id: "q-ts-27",
      prompt: "Đọc lỗi dài của TypeScript nên bắt đầu từ?",
      options: ["Dòng đầu tiên duy nhất", "Bỏ qua", "Dòng cuối chứa nguyên nhân gốc"],
      answerIndex: 2,
      explanation: "Các dòng lồng nhau đi dần tới nguyên nhân.",
    },
    {
      id: "q-ts-28",
      prompt: "`useState<string[]>([])` cần chỉ rõ kiểu vì?",
      options: ["Bắt buộc mọi lúc", "`[]` một mình bị suy ra là `never[]`", "Để chạy nhanh hơn"],
      answerIndex: 1,
      explanation: "Giá trị rỗng không có thông tin phần tử.",
    },
    {
      id: "q-ts-29",
      prompt: "Kiểu sự kiện của `onChange` trên `input`?",
      options: ["`ChangeEvent<HTMLInputElement>`", "`Event`", "`any`"],
      answerIndex: 0,
      explanation: "Mẫu `TenSuKien<KieuPhanTu>`.",
    },
    {
      id: "q-ts-30",
      prompt: "Trạng thái đang tải, lỗi hoặc có dữ liệu nên mô hình hoá bằng?",
      options: ["Ba cờ boolean", "`any`", "Union phân biệt"],
      answerIndex: 2,
      explanation: "Không có tổ hợp mâu thuẫn như vừa đang tải vừa lỗi.",
    },
    {
      id: "q-ts-31",
      prompt: "Cách đưa dữ liệu API vào chương trình an toàn?",
      options: ["Gán `unknown` rồi kiểm tra bằng schema", "`as Kieu`", "`@ts-ignore`"],
      answerIndex: 0,
      explanation: "Kiểm tra một lần ở biên.",
    },
    {
      id: "q-ts-32",
      prompt: "`z.infer<typeof Schema>` cho gì?",
      options: ["Dữ liệu đã kiểm tra", "Kiểu TypeScript từ schema", "Lỗi"],
      answerIndex: 1,
      explanation: "Kiểu và bộ kiểm tra cùng một nguồn.",
    },
    {
      id: "q-ts-33",
      prompt: "`JSON.parse(s)` trả về kiểu?",
      options: ["`unknown`", "`string`", "`any`"],
      answerIndex: 2,
      explanation: "Nên gán vào `unknown` rồi kiểm tra.",
    },
    {
      id: "q-ts-34",
      prompt: "`satisfies` khác `as` ở điểm?",
      options: ["Bỏ qua kiểm tra", "Kiểm tra thật và giữ kiểu hẹp", "Giống hệt"],
      answerIndex: 1,
      explanation: "`as` chỉ ép kiểu, `satisfies` kiểm tra.",
    },
    {
      id: "q-ts-35",
      prompt: "Kiểu nhãn (branded type) giúp?",
      options: ["Phân biệt giá trị cùng kiểu cơ sở như id người dùng và id đơn hàng", "Tăng tốc độ", "Xoá kiểu"],
      answerIndex: 0,
      explanation: "Gán nhầm loại id bị báo lỗi biên dịch.",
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

    {
      id: "hien-thi-ket-qua",
      title: "Hiển thị kết quả (union phân biệt)",
      prompt:
        "Cho kiểu `KetQua` là union phân biệt theo `loai`: `{ loai: \"thanh-cong\"; du: string[] }`, `{ loai: \"loi\"; thongBao: string }` và `{ loai: \"dang-tai\" }`. Viết hàm `hienThi(kq)` trả về chuỗi: với `thanh-cong` là các phần tử nối bằng `\", \"` (mảng rỗng cho `\"Không có dữ liệu\"`); với `loi` là `\"Lỗi: \"` cộng thông báo; với `dang-tai` là `\"Đang tải...\"`.",
      starter:
        "type KetQua =\n  | { loai: \"thanh-cong\"; du: string[] }\n  | { loai: \"loi\"; thongBao: string }\n  | { loai: \"dang-tai\" };\n\nfunction hienThi(kq: KetQua): string {\n  // viết code ở đây\n}\n",
      tests: `
test("thành công có dữ liệu", () => assert(hienThi({ loai: "thanh-cong", du: ["a", "b"] }) === "a, b", "Nhận " + hienThi({ loai: "thanh-cong", du: ["a", "b"] })));
test("thành công nhưng rỗng", () => assert(hienThi({ loai: "thanh-cong", du: [] }) === "Không có dữ liệu"));
test("lỗi", () => assert(hienThi({ loai: "loi", thongBao: "Mất mạng" }) === "Lỗi: Mất mạng"));
test("đang tải", () => assert(hienThi({ loai: "dang-tai" }) === "Đang tải..."));
`,
      hint: "Dùng `switch (kq.loai)` hoặc chuỗi `if`; trong mỗi nhánh TypeScript đã biết đúng thuộc tính. Với mảng dùng `join(\", \")`.",
    },
    {
      id: "nhom-theo",
      title: "Nhóm theo khoá (generics)",
      prompt:
        "Viết hàm generic `nhomTheo<T>(ds, khoa)` nhận mảng `ds` và hàm `khoa(phanTu)` trả về chuỗi. Trả về đối tượng có mỗi khoá chứa **mảng các phần tử** thuộc nhóm đó, giữ nguyên thứ tự xuất hiện. Mảng rỗng cho đối tượng rỗng.",
      starter:
        "function nhomTheo<T>(ds: T[], khoa: (phanTu: T) => string): Record<string, T[]> {\n  // viết code ở đây\n}\n",
      tests: `
const hs = [{ ten: "An", lop: "10A" }, { ten: "Bình", lop: "10B" }, { ten: "Chi", lop: "10A" }];
test("nhóm theo lớp", () => {
  const kq = nhomTheo(hs, (h) => h.lop);
  assert(JSON.stringify(kq["10A"].map((h) => h.ten)) === '["An","Chi"]', "Nhận " + JSON.stringify(kq));
  assert(kq["10B"].length === 1);
});
test("nhóm số theo chẵn lẻ", () => {
  const kq = nhomTheo([1, 2, 3, 4, 5], (n) => (n % 2 === 0 ? "chan" : "le"));
  assert(JSON.stringify(kq.le) === "[1,3,5]" && JSON.stringify(kq.chan) === "[2,4]");
});
test("mảng rỗng", () => assert(Object.keys(nhomTheo([], (x) => String(x))).length === 0));
`,
      hint: "Tạo đối tượng rỗng, duyệt mảng; với mỗi phần tử tính khoá, nếu chưa có thì gán mảng rỗng rồi `push`.",
    },
  ],
};
