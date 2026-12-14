import type { SubjectManifest } from "@/core/types";

export const javascript: SubjectManifest = {
  id: "javascript",
  title: "JavaScript",
  description: "Ngôn ngữ chạy trong mọi trình duyệt, và cả trên máy chủ nhờ Node.js.",
  icon: "JS",
  color: "#a16207",
  kind: "language",
  level: 1,
  usedFor: ["Web", "Frontend", "Backend"],
  prerequisites: ["tu-duy-lap-trinh"],
  supports: ["lesson", "flashcard", "quiz", "exercise"],
  roadmap: [
    {
      id: "co-ban",
      title: "Cơ bản",
      lessonIds: ["bien-kieu-du-lieu", "toan-tu-dieu-kien", "vong-lap", "ham", "loi-va-go-loi"],
    },
    {
      id: "du-lieu",
      title: "Làm việc với dữ liệu",
      lessonIds: ["mang", "doi-tuong", "chuoi-regex"],
    },
    {
      id: "nang-cao",
      title: "Nền tảng nâng cao",
      lessonIds: ["closure-pham-vi", "async-await", "prototype-class"],
    },
    {
      id: "trinh-duyet",
      title: "Trong trình duyệt",
      lessonIds: ["dom-su-kien", "fetch", "module"],
    },
  ],
  lessons: [
    { id: "bien-kieu-du-lieu", title: "Biến và kiểu dữ liệu", slug: "bien-kieu-du-lieu", minutes: 15 },
    { id: "toan-tu-dieu-kien", title: "Toán tử và điều kiện", slug: "toan-tu-dieu-kien", minutes: 12 },
    { id: "vong-lap", title: "Vòng lặp", slug: "vong-lap", minutes: 12 },
    { id: "ham", title: "Hàm", slug: "ham", minutes: 16 },
    { id: "loi-va-go-loi", title: "Xử lý lỗi và gỡ lỗi", slug: "loi-va-go-loi", minutes: 14 },
    { id: "mang", title: "Mảng: map, filter, reduce", slug: "mang", minutes: 16 },
    { id: "doi-tuong", title: "Đối tượng, Map và JSON", slug: "doi-tuong", minutes: 15 },
    { id: "chuoi-regex", title: "Chuỗi và biểu thức chính quy", slug: "chuoi-regex", minutes: 16 },
    { id: "closure-pham-vi", title: "Phạm vi và closure", slug: "closure-pham-vi", minutes: 14 },
    { id: "async-await", title: "Promise và async/await", slug: "async-await", minutes: 18 },
    { id: "prototype-class", title: "Class, prototype và this", slug: "prototype-class", minutes: 16 },
    { id: "dom-su-kien", title: "DOM và sự kiện", slug: "dom-su-kien", minutes: 16 },
    { id: "fetch", title: "Gọi mạng với fetch", slug: "fetch", minutes: 15 },
    { id: "module", title: "Module và npm", slug: "module", minutes: 13 },
  ],
  cards: [
    {
      id: "const-let-var",
      front: "Nên khai báo biến bằng `const`, `let` hay `var`?",
      back: "Mặc định `const`; dùng `let` khi cần gán lại; tránh `var` vì phạm vi hàm gây lỗi khó thấy.",
    },
    {
      id: "const-mutable",
      front: "`const ds = []` rồi `ds.push(1)` có lỗi không?",
      back: "Không. `const` chỉ cấm gán lại tên biến, không cấm thay đổi nội dung mảng hoặc đối tượng.",
    },
    {
      id: "typeof-null",
      front: "`typeof null` trả về gì và vì sao?",
      back: "`\"object\"`. Đây là lỗi lịch sử của ngôn ngữ; `null` không phải đối tượng.",
    },
    {
      id: "float-sum",
      front: "Vì sao `0.1 + 0.2 !== 0.3`?",
      back: "Số thực nhị phân không biểu diễn chính xác 0,1 và 0,2; kết quả là 0.30000000000000004. So sánh với sai số nhỏ hoặc dùng số nguyên cho tiền.",
    },
    {
      id: "equal-strict",
      front: "Khác nhau giữa `==` và `===`?",
      back: "`==` đổi kiểu rồi mới so sánh; `===` so cả kiểu và giá trị. Luôn dùng `===`.",
    },
    {
      id: "falsy-list",
      front: "Những giá trị nào là falsy?",
      back: "`false`, `0`, `\"\"`, `null`, `undefined`, `NaN`, `0n`. Mọi giá trị khác là truthy, kể cả `[]` và `{}`.",
    },
    {
      id: "nullish",
      front: "`??` khác `||` ở điểm nào khi đặt giá trị mặc định?",
      back: "`??` chỉ thay khi giá trị là `null` hoặc `undefined`; `||` thay cả khi là `0` hoặc chuỗi rỗng.",
    },
    {
      id: "optional-chain",
      front: "`a?.b?.c` làm gì?",
      back: "Đọc `c` an toàn: nếu `a` hoặc `b` là `null` hoặc `undefined` thì trả về `undefined` thay vì ném lỗi.",
    },
    {
      id: "off-by-one",
      front: "Điều kiện dừng đúng khi duyệt mảng `ds` bằng `for` là gì?",
      back: "`i < ds.length`. Chỉ số chạy từ 0 đến `length - 1`; dùng `<=` sẽ lấy thừa một phần tử `undefined`.",
    },
    {
      id: "for-of-vs-in",
      front: "`for...of` và `for...in` khác nhau thế nào?",
      back: "`for...of` duyệt các giá trị của mảng, chuỗi, Map, Set. `for...in` duyệt tên thuộc tính của đối tượng, không dùng cho mảng.",
    },
    {
      id: "pure-function",
      front: "Hàm thuần khiết (pure) là gì?",
      back: "Hàm luôn trả cùng kết quả với cùng đầu vào và không gây tác dụng phụ (không sửa biến ngoài, không đổi đối số).",
    },
    {
      id: "arrow-object",
      front: "Làm sao trả về đối tượng từ hàm mũi tên một biểu thức?",
      back: "Bọc trong ngoặc tròn: `() => ({ a: 1 })`. Không có ngoặc, `{` bị hiểu là thân hàm.",
    },
    {
      id: "map-filter-reduce",
      front: "`map`, `filter`, `reduce` mỗi cái trả về gì?",
      back: "`map` trả mảng cùng độ dài đã biến đổi; `filter` trả mảng con thoả điều kiện; `reduce` gộp mảng thành một giá trị.",
    },
    {
      id: "sort-default",
      front: "Vì sao `[10, 9, 1].sort()` ra `[1, 10, 9]`?",
      back: "`sort` mặc định so sánh như chuỗi. Với số phải truyền `(a, b) => a - b`. Lưu ý `sort` cũng sửa mảng gốc.",
    },
    {
      id: "spread-shallow",
      front: "Spread `{ ...obj }` sao chép sâu hay nông?",
      back: "Nông: thuộc tính con là đối tượng vẫn dùng chung. Muốn sao chép sâu dùng `structuredClone`.",
    },
    {
      id: "object-equality",
      front: "`{} === {}` cho kết quả gì?",
      back: "`false`. Đối tượng so sánh theo tham chiếu, hai đối tượng riêng biệt không bằng nhau dù nội dung giống.",
    },
    {
      id: "closure-def",
      front: "Closure là gì?",
      back: "Hàm cùng các biến nó nhớ từ phạm vi nơi nó được tạo, kể cả khi hàm bên ngoài đã chạy xong.",
    },
    {
      id: "var-loop",
      front: "Vì sao `for (var i...)` với `setTimeout` in ra cùng một số?",
      back: "`var` chỉ có một biến `i` dùng chung; khi callback chạy thì vòng lặp đã xong. `let` tạo biến riêng cho mỗi vòng.",
    },
    {
      id: "event-loop-order",
      front: "Thứ tự chạy: code đồng bộ, `setTimeout(0)`, `Promise.then`?",
      back: "Code đồng bộ trước, rồi microtask (`Promise.then`), cuối cùng là macrotask (`setTimeout`).",
    },
    {
      id: "async-return",
      front: "Hàm `async` trả về gì?",
      back: "Luôn trả về một Promise. Giá trị `return` thành giá trị của Promise; lỗi ném ra thành Promise bị reject.",
    },
    {
      id: "promise-all",
      front: "Khi nào dùng `Promise.all` thay vì `await` lần lượt?",
      back: "Khi các việc độc lập nhau: chạy song song, tổng thời gian bằng việc lâu nhất. Nó thất bại nếu một việc thất bại.",
    },
    {
      id: "foreach-async",
      front: "Vì sao không nên dùng `forEach` với hàm `async`?",
      back: "`forEach` không đợi Promise của callback. Dùng `for...of` với `await`, hoặc `Promise.all(mang.map(...))`.",
    },
    {
      id: "this-lost",
      front: "Vì sao truyền `obj.phuongThuc` làm callback hay mất `this`?",
      back: "`this` được quyết định bởi cách gọi. Gọi tách khỏi đối tượng thì `this` là `undefined`. Dùng hàm mũi tên hoặc `bind`.",
    },
    {
      id: "textcontent-innerhtml",
      front: "Khi nào dùng `textContent`, khi nào `innerHTML`?",
      back: "`textContent` cho chữ, an toàn với dữ liệu người dùng. `innerHTML` chỉ với HTML do bạn viết, vì có thể bị XSS.",
    },
    {
      id: "delegation",
      front: "Uỷ quyền sự kiện (event delegation) là gì?",
      back: "Gắn một listener ở phần tử cha và dùng `e.target.closest(...)` để biết con nào được bấm; hoạt động với cả phần tử thêm sau.",
    },
    {
      id: "fetch-ok",
      front: "`fetch` có báo lỗi khi máy chủ trả 404 không?",
      back: "Không. Chỉ lỗi mạng mới reject. Luôn kiểm tra `response.ok` và tự ném lỗi nếu sai.",
    },
    {
      id: "cors",
      front: "Lỗi CORS nằm ở đâu và sửa thế nào?",
      back: "Ở cấu hình máy chủ đích: nó phải gửi `Access-Control-Allow-Origin` phù hợp. Không sửa được từ JavaScript phía trình duyệt.",
    },
    {
      id: "module-types",
      front: "Khác nhau giữa named export và default export?",
      back: "Named export import bằng đúng tên trong `{}` và một file có nhiều cái; default export mỗi file một cái, import đặt tên tuỳ ý.",
    },
    {
      id: "node-modules-git",
      front: "Có nên commit thư mục `node_modules` không?",
      back: "Không. Commit `package.json` và `package-lock.json`, còn `node_modules` thêm vào `.gitignore` và tạo lại bằng `npm install`.",
    },
  ],
  quizzes: [
    {
      id: "q-const",
      prompt: "Trong đoạn `const ds = [1, 2]; ds.push(3); ds = [];`, câu lệnh nào gây lỗi?",
      options: ["`ds.push(3)`", "Cả hai đều lỗi", "`ds = []`"],
      answerIndex: 2,
      explanation: "`const` cấm gán lại tên. `push` chỉ thay đổi nội dung mảng nên hợp lệ.",
    },
    {
      id: "q-typeof",
      prompt: "`typeof [1, 2, 3]` trả về gì?",
      options: ["`\"object\"`", "`\"array\"`", "`\"list\"`"],
      answerIndex: 0,
      explanation: "Mảng là đối tượng. Dùng `Array.isArray(x)` để phân biệt mảng.",
    },
    {
      id: "q-plus",
      prompt: "`\"5\" + 3` và `\"5\" - 3` lần lượt cho kết quả nào?",
      options: ["`8` và `2`", "`\"53\"` và `2`", "`\"53\"` và `\"53\"`"],
      answerIndex: 1,
      explanation: "`+` với chuỗi là nối chuỗi; `-` chỉ có nghĩa với số nên đổi `\"5\"` thành số.",
    },
    {
      id: "q-float",
      prompt: "Cách an toàn để lưu tiền trong tính toán là gì?",
      options: ["Dùng số thực và làm tròn mỗi bước", "Dùng chuỗi và cộng chuỗi", "Dùng số nguyên theo đơn vị nhỏ nhất (đồng, xu)"],
      answerIndex: 2,
      explanation: "Số nguyên không bị sai số nhị phân như `0.1 + 0.2`.",
    },
    {
      id: "q-strict",
      prompt: "Biểu thức nào cho kết quả `false`?",
      options: ["`5 == \"5\"`", "`5 === \"5\"`", "`null == undefined`"],
      answerIndex: 1,
      explanation: "`===` so cả kiểu: số 5 khác chuỗi \"5\". Hai biểu thức còn lại đều `true` do `==` đổi kiểu.",
    },
    {
      id: "q-falsy",
      prompt: "Giá trị nào là truthy?",
      options: ["`[]`", "`0`", "`\"\"`"],
      answerIndex: 0,
      explanation: "Mảng rỗng là đối tượng nên truthy. `0` và chuỗi rỗng là falsy.",
    },
    {
      id: "q-nullish",
      prompt: "`const n = 0; n ?? 10` cho kết quả nào?",
      options: ["`10`", "`undefined`", "`0`"],
      answerIndex: 2,
      explanation: "`??` chỉ thay khi giá trị là `null` hoặc `undefined`. Với `||` kết quả sẽ là `10`.",
    },
    {
      id: "q-optional",
      prompt: "`const u = {}; u.dia?.tp` cho kết quả gì?",
      options: ["`undefined`", "Ném `TypeError`", "`null`"],
      answerIndex: 0,
      explanation: "`?.` dừng êm và trả `undefined` khi vế trái là `null` hoặc `undefined`.",
    },
    {
      id: "q-loop-count",
      prompt: "`for (let i = 0; i < 5; i++)` chạy thân vòng lặp bao nhiêu lần?",
      options: ["4 lần", "5 lần", "6 lần"],
      answerIndex: 1,
      explanation: "`i` nhận các giá trị 0, 1, 2, 3, 4 rồi dừng khi `i` bằng 5.",
    },
    {
      id: "q-break",
      prompt: "Với `[3, 8, -1, 5]`, vòng `for...of` có `if (n < 0) continue;` in ra những số nào?",
      options: ["3 và 8", "3, 8, -1 và 5", "3, 8 và 5"],
      answerIndex: 2,
      explanation: "`continue` chỉ bỏ qua vòng hiện tại (số -1), vòng lặp vẫn tiếp tục tới 5.",
    },
    {
      id: "q-forin",
      prompt: "Cách nào đúng để duyệt cả khoá và giá trị của một đối tượng dữ liệu?",
      options: ["`for (const x of obj)`", "`for (const [k, v] of Object.entries(obj))`", "`obj.forEach((v, k) => ...)`"],
      answerIndex: 1,
      explanation: "Đối tượng thường không duyệt được bằng `for...of` trực tiếp và không có `forEach`. `Object.entries` trả về mảng cặp khoá và giá trị.",
    },
    {
      id: "q-return",
      prompt: "Hàm `const f = (a, b) => { a + b };` khi gọi `f(1, 2)` trả về gì?",
      options: ["`undefined`", "`3`", "`NaN`"],
      answerIndex: 0,
      explanation: "Có `{}` thì phải viết `return`. Không có `return`, hàm trả về `undefined`.",
    },
    {
      id: "q-default",
      prompt: "`function f(x = 5) { return x; }`. `f(undefined)` và `f(null)` lần lượt trả về?",
      options: ["`5` và `5`", "`undefined` và `null`", "`5` và `null`"],
      answerIndex: 2,
      explanation: "Giá trị mặc định chỉ dùng khi đối số là `undefined`. `null` được coi là một giá trị cố ý.",
    },
    {
      id: "q-byref",
      prompt: "Sau `function them(ds) { ds.push(1); } const a = []; them(a);`, `a` là gì?",
      options: ["`[1]`", "`[]`", "`undefined`"],
      answerIndex: 0,
      explanation: "Mảng truyền theo tham chiếu, nên `push` trong hàm sửa chính mảng `a`.",
    },
    {
      id: "q-error-type",
      prompt: "Lỗi \"Cannot read properties of undefined\" thuộc loại nào?",
      options: ["`SyntaxError`", "`TypeError`", "`RangeError`"],
      answerIndex: 1,
      explanation: "`TypeError` xảy ra khi dùng giá trị sai kiểu, ví dụ đọc thuộc tính của `undefined`.",
    },
    {
      id: "q-catch",
      prompt: "Cách xử lý lỗi nào đáng khuyến khích?",
      options: ["Để `catch` rỗng cho chương trình khỏi sập", "Bọc toàn bộ chương trình trong một `try`", "Bắt đúng lỗi biết xử lý, còn lại ném tiếp"],
      answerIndex: 2,
      explanation: "`catch` rỗng nuốt lỗi và làm bạn mất hàng giờ tìm sau này. Chỉ bắt lỗi bạn thật sự xử lý được.",
    },
    {
      id: "q-map",
      prompt: "`[1, 2, 3].map((x) => x * 2)` trả về gì?",
      options: ["`6`", "`[2, 4, 6]`", "`[1, 2, 3]` đã bị sửa"],
      answerIndex: 1,
      explanation: "`map` trả về mảng mới cùng độ dài và không sửa mảng gốc.",
    },
    {
      id: "q-filter",
      prompt: "`[4, 9, 6, 8].filter((d) => d >= 8)` trả về gì?",
      options: ["`[9, 8]`", "`[8, 9]`", "`[4, 6]`"],
      answerIndex: 0,
      explanation: "`filter` giữ nguyên thứ tự ban đầu: 9 đứng trước 8.",
    },
    {
      id: "q-reduce",
      prompt: "`[1, 2, 3, 4].reduce((t, x) => t + x, 10)` bằng bao nhiêu?",
      options: ["`10`", "`15`", "`20`"],
      answerIndex: 2,
      explanation: "Giá trị khởi đầu là 10, cộng thêm 1 + 2 + 3 + 4 = 10, ra 20.",
    },
    {
      id: "q-sort",
      prompt: "Cách nào sắp xếp số tăng dần đúng và không sửa mảng gốc `a`?",
      options: ["`[...a].sort((x, y) => x - y)`", "`a.sort()`", "`a.sort((x, y) => y - x)`"],
      answerIndex: 0,
      explanation: "Cần hàm so sánh cho số, và sao chép mảng trước để không sửa `a`.",
    },
    {
      id: "q-spread",
      prompt: "`const a = { n: 1, d: { x: 1 } }; const b = { ...a }; b.d.x = 9;` thì `a.d.x` là bao nhiêu?",
      options: ["`1`", "`9`", "`undefined`"],
      answerIndex: 1,
      explanation: "Spread sao chép nông: `a.d` và `b.d` là cùng một đối tượng.",
    },
    {
      id: "q-destruct",
      prompt: "`const { ten: hoTen, tuoi = 18 } = { ten: \"An\" };` cho `hoTen` và `tuoi` là gì?",
      options: ["`undefined` và `18`", "`\"An\"` và `undefined`", "`\"An\"` và `18`"],
      answerIndex: 2,
      explanation: "`ten: hoTen` đổi tên biến; `tuoi` không có trong đối tượng nên lấy giá trị mặc định 18.",
    },
    {
      id: "q-json",
      prompt: "`JSON.parse(\"{ten: 'An'}\")` xảy ra điều gì?",
      options: ["Trả về đối tượng `{ ten: \"An\" }`", "Ném `SyntaxError`", "Trả về `null`"],
      answerIndex: 1,
      explanation: "JSON bắt buộc khoá và chuỗi đặt trong ngoặc kép. Dữ liệu ngoài luôn nên đặt trong `try/catch`.",
    },
    {
      id: "q-regex-anchor",
      prompt: "Regex nào chỉ khớp chuỗi gồm đúng ba chữ số?",
      options: ["`/^\\d{3}$/`", "`/\\d{3}/`", "`/\\d+/`"],
      answerIndex: 0,
      explanation: "`^` và `$` buộc khớp toàn bộ chuỗi; không có chúng, `/\\d{3}/` khớp cả \"a123b\".",
    },
    {
      id: "q-normalize",
      prompt: "Vì sao nên `normalize()` chuỗi tiếng Việt trước khi so sánh?",
      options: ["Để chuỗi in đậm hơn", "Để chuỗi ngắn đi", "Vì một chữ có dấu có thể được lưu bằng hai cách mã hoá khác nhau"],
      answerIndex: 2,
      explanation: "Ký tự dựng sẵn và ký tự gốc cộng dấu rời trông giống nhau nhưng `===` cho `false`.",
    },
    {
      id: "q-closure",
      prompt: "Với `const a = taoBoDem(); a(); a();` (xem bài), lần gọi `a()` thứ ba trả về?",
      options: ["`3`", "`1`", "`2`"],
      answerIndex: 0,
      explanation: "Closure giữ biến `dem` giữa các lần gọi nên bộ đếm tiếp tục tăng.",
    },
    {
      id: "q-var-loop",
      prompt: "`for (var i = 0; i < 3; i++) setTimeout(() => console.log(i))` in ra?",
      options: ["`0 1 2`", "`3 3 3`", "`1 2 3`"],
      answerIndex: 1,
      explanation: "`var` dùng chung một biến; callback chạy sau khi vòng lặp xong lúc `i` bằng 3.",
    },
    {
      id: "q-order",
      prompt: "Thứ tự in của: `console.log(1); setTimeout(() => console.log(2)); Promise.resolve().then(() => console.log(3)); console.log(4);`",
      options: ["1, 2, 3, 4", "1, 3, 4, 2", "1, 4, 3, 2"],
      answerIndex: 2,
      explanation: "Đồng bộ (1, 4), rồi microtask của Promise (3), cuối cùng macrotask `setTimeout` (2).",
    },
    {
      id: "q-await",
      prompt: "`const ds = layDanhSach(); console.log(ds.length);` in `undefined` vì sao (biết `layDanhSach` là hàm `async`)?",
      options: ["Mảng rỗng", "Quên `await`, nên `ds` là Promise", "`length` không tồn tại với mảng"],
      answerIndex: 1,
      explanation: "Hàm `async` luôn trả về Promise. Thiếu `await` bạn không nhận được mảng.",
    },
    {
      id: "q-parallel",
      prompt: "Hai request độc lập, mỗi cái 300ms. Cách nào hoàn thành nhanh nhất?",
      options: ["`await Promise.all([a(), b()])`", "`await a(); await b();`", "`a(); b();` rồi đọc kết quả ngay"],
      answerIndex: 0,
      explanation: "`Promise.all` chạy song song (khoảng 300ms) trong khi tuần tự mất khoảng 600ms.",
    },
    {
      id: "q-this",
      prompt: "Trong class, truyền `this.xuLy` thẳng làm callback và gặp `this` là `undefined`. Cách sửa gọn nhất?",
      options: ["Đổi tên phương thức", "Thêm `var` trước `this`", "Dùng hàm mũi tên: `() => this.xuLy()`"],
      answerIndex: 2,
      explanation: "Hàm mũi tên giữ `this` của phạm vi bao quanh. Có thể dùng `bind`, nhưng mũi tên thường gọn hơn.",
    },
    {
      id: "q-private",
      prompt: "Trong `class A { #x = 1; }`, truy cập `new A().#x` từ bên ngoài class sẽ ra sao?",
      options: ["Báo lỗi cú pháp", "Trả về `1`", "Trả về `undefined`"],
      answerIndex: 0,
      explanation: "Trường `#` là riêng tư thật sự: chỉ code bên trong class được truy cập.",
    },
    {
      id: "q-xss",
      prompt: "Hiển thị nội dung người dùng nhập an toàn nhất bằng cách nào?",
      options: ["`el.innerHTML = nhap`", "`el.textContent = nhap`", "`eval(nhap)`"],
      answerIndex: 1,
      explanation: "`textContent` coi dữ liệu là chữ thuần nên không chạy mã chèn lẫn. `innerHTML` dễ bị XSS.",
    },
    {
      id: "q-preventdefault",
      prompt: "Vì sao thường gọi `e.preventDefault()` trong listener `submit` của form?",
      options: ["Để form gửi nhanh hơn", "Để xoá dữ liệu trong form", "Để chặn trình duyệt tải lại trang và tự xử lý bằng JavaScript"],
      answerIndex: 2,
      explanation: "Hành vi mặc định của submit là gửi form và tải lại trang.",
    },
    {
      id: "q-fetch-404",
      prompt: "Máy chủ trả mã 404. Điều gì xảy ra với `await fetch(url)`?",
      options: ["Promise bị reject", "Promise vẫn thành công, `response.ok` là `false`", "Trình duyệt tự thử lại"],
      answerIndex: 1,
      explanation: "`fetch` chỉ reject khi lỗi mạng. Mã trạng thái lỗi HTTP bạn phải tự kiểm tra bằng `response.ok`.",
    },
    {
      id: "q-module-path",
      prompt: "Vì sao `import x from \"tien-ich.js\"` (thiếu `./`) thường báo lỗi?",
      options: ["Vì thiếu `./` nên bị hiểu là tên gói trong `node_modules`", "Vì tên file có dấu gạch", "Vì `.js` không được viết"],
      answerIndex: 0,
      explanation: "Đường dẫn tương đối phải bắt đầu bằng `./` hoặc `../`.",
    },
    {
      id: "q-lock",
      prompt: "Tệp nào đảm bảo mọi máy cài đúng cùng phiên bản thư viện?",
      options: ["`node_modules`", "`.gitignore`", "`package-lock.json`"],
      answerIndex: 2,
      explanation: "File khoá ghi phiên bản chính xác đã cài; nên commit nó cùng `package.json`.",
    },
  ],
  exercises: [
    {
      id: "fizz-buzz",
      title: "FizzBuzz",
      prompt:
        "Viết hàm `fizzBuzz(n)` trả về mảng `n` chuỗi cho các số từ 1 đến `n`: chia hết cho 3 là `\"Fizz\"`, chia hết cho 5 là `\"Buzz\"`, chia hết cho cả hai là `\"FizzBuzz\"`, còn lại là chính số đó dưới dạng chuỗi.",
      starter: "function fizzBuzz(n) {\n  // viết code ở đây\n}\n",
      tests: `
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
test("n = 5", () => assert(eq(fizzBuzz(5), ["1", "2", "Fizz", "4", "Buzz"]), "Nhận " + JSON.stringify(fizzBuzz(5))));
test("n = 15 kết thúc bằng FizzBuzz", () => assert(fizzBuzz(15)[14] === "FizzBuzz", "Nhận " + fizzBuzz(15)[14]));
test("n = 0 cho mảng rỗng", () => assert(eq(fizzBuzz(0), [])));
test("độ dài bằng n", () => assert(fizzBuzz(30).length === 30));
`,
      hint: "Kiểm tra trường hợp chia hết cho 15 (hoặc cả 3 và 5) trước, rồi mới đến 3 và 5.",
    },
    {
      id: "dao-chuoi",
      title: "Đảo ngược chuỗi",
      prompt: "Viết hàm `daoChuoi(s)` trả về chuỗi `s` viết ngược. Chuỗi rỗng trả về chuỗi rỗng.",
      starter: "function daoChuoi(s) {\n  // viết code ở đây\n}\n",
      tests: `
test("abc", () => assert(daoChuoi("abc") === "cba", "Nhận " + daoChuoi("abc")));
test("có khoảng trắng", () => assert(daoChuoi("xin chao") === "oahc nix"));
test("chuỗi rỗng", () => assert(daoChuoi("") === ""));
test("một ký tự", () => assert(daoChuoi("a") === "a"));
`,
      hint: "Chuỗi không có `reverse`, nhưng mảng có: `s.split(\"\")`, `reverse()`, rồi `join(\"\")`.",
    },
    {
      id: "dem-nguyen-am",
      title: "Đếm nguyên âm",
      prompt:
        "Viết hàm `demNguyenAm(s)` đếm các nguyên âm `a e i o u y` trong chuỗi, không phân biệt hoa thường và coi chữ có dấu tiếng Việt như chữ gốc (ví dụ `ệ` tính là `e`).",
      starter: "function demNguyenAm(s) {\n  // viết code ở đây\n}\n",
      tests: `
test("Xin chào", () => assert(demNguyenAm("Xin chào") === 3, "Nhận " + demNguyenAm("Xin chào")));
test("Việt Nam", () => assert(demNguyenAm("Việt Nam") === 3, "Nhận " + demNguyenAm("Việt Nam")));
test("chữ hoa", () => assert(demNguyenAm("AEIOU") === 5));
test("rỗng", () => assert(demNguyenAm("") === 0));
test("y tính là nguyên âm", () => assert(demNguyenAm("rhythm") === 1, "Nhận " + demNguyenAm("rhythm")));
`,
      hint: "`s.normalize(\"NFD\")` tách dấu ra khỏi chữ; bỏ các ký tự dấu bằng `replace(/[\\u0300-\\u036f]/g, \"\")`; rồi dùng `match(/[aeiouy]/gi)` (có thể trả về `null`).",
    },
    {
      id: "tong-mang",
      title: "Tổng của mảng",
      prompt: "Viết hàm `tongMang(ds)` trả về tổng các số trong mảng, dùng `reduce`. Mảng rỗng trả về `0`.",
      starter: "function tongMang(ds) {\n  // viết code ở đây\n}\n",
      tests: `
test("[1, 2, 3]", () => assert(tongMang([1, 2, 3]) === 6, "Nhận " + tongMang([1, 2, 3])));
test("có số âm", () => assert(tongMang([5, -2, -3]) === 0));
test("mảng rỗng", () => assert(tongMang([]) === 0, "Nhận " + tongMang([])));
test("không sửa mảng gốc", () => {
  const a = [1, 2];
  tongMang(a);
  assert(a.length === 2);
});
`,
      hint: "`ds.reduce((tich, x) => tich + x, 0)`. Đừng quên giá trị khởi đầu `0`.",
    },
    {
      id: "nhom-theo",
      title: "Nhóm theo khoá",
      prompt:
        "Viết hàm `nhomTheo(ds, hamKhoa)` gom các phần tử của `ds` vào đối tượng, khoá là kết quả của `hamKhoa(phanTu)`, giá trị là mảng các phần tử có cùng khoá (giữ thứ tự ban đầu).",
      starter: "function nhomTheo(ds, hamKhoa) {\n  // viết code ở đây\n}\n",
      tests: `
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
test("theo độ dài từ", () => {
  const kq = nhomTheo(["a", "bb", "c", "dd", "eee"], (t) => t.length);
  assert(eq(kq, { 1: ["a", "c"], 2: ["bb", "dd"], 3: ["eee"] }), "Nhận " + JSON.stringify(kq));
});
test("theo chẵn lẻ", () => {
  const kq = nhomTheo([1, 2, 3, 4, 5], (x) => (x % 2 === 0 ? "chan" : "le"));
  assert(eq(kq, { le: [1, 3, 5], chan: [2, 4] }), "Nhận " + JSON.stringify(kq));
});
test("mảng rỗng", () => assert(eq(nhomTheo([], (x) => x), {})));
`,
      hint: "Dùng `reduce` với `{}` làm giá trị khởi đầu: `(kq[k] ??= []).push(x)` hoặc kiểm tra `kq[k]` trước khi thêm.",
    },
    {
      id: "loai-trung",
      title: "Loại phần tử trùng",
      prompt: "Viết hàm `loaiTrung(ds)` trả về mảng mới không có phần tử trùng, giữ thứ tự xuất hiện đầu tiên.",
      starter: "function loaiTrung(ds) {\n  // viết code ở đây\n}\n",
      tests: `
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
test("số", () => assert(eq(loaiTrung([3, 1, 3, 2, 1]), [3, 1, 2]), "Nhận " + JSON.stringify(loaiTrung([3, 1, 3, 2, 1]))));
test("chuỗi", () => assert(eq(loaiTrung(["a", "b", "a"]), ["a", "b"])));
test("rỗng", () => assert(eq(loaiTrung([]), [])));
test("không sửa mảng gốc", () => {
  const a = [1, 1];
  loaiTrung(a);
  assert(a.length === 2, "Mảng gốc bị sửa");
});
`,
      hint: "`[...new Set(ds)]` là cách ngắn nhất.",
    },
    {
      id: "tao-bo-dem",
      title: "Bộ đếm bằng closure",
      prompt:
        "Viết hàm `taoBoDem(batDau = 0)` trả về đối tượng có ba phương thức: `tang()` tăng 1, `giam()` giảm 1 và `giaTri()` trả về giá trị hiện tại. Mỗi lần gọi `taoBoDem` tạo ra một bộ đếm độc lập. Giá trị không được truy cập trực tiếp từ ngoài.",
      starter: "function taoBoDem(batDau = 0) {\n  // viết code ở đây\n}\n",
      tests: `
test("bắt đầu từ 0", () => assert(taoBoDem().giaTri() === 0));
test("tăng và giảm", () => {
  const b = taoBoDem(10);
  b.tang();
  b.tang();
  b.giam();
  assert(b.giaTri() === 11, "Nhận " + b.giaTri());
});
test("hai bộ đếm độc lập", () => {
  const a = taoBoDem();
  const b = taoBoDem();
  a.tang();
  assert(a.giaTri() === 1 && b.giaTri() === 0, "a = " + a.giaTri() + ", b = " + b.giaTri());
});
test("không lộ giá trị ra ngoài", () => {
  const b = taoBoDem(5);
  assert(Object.keys(b).sort().join() === "giaTri,giam,tang", "Chỉ nên có tang, giam, giaTri; nhận " + Object.keys(b).join());
});
`,
      hint: "Khai báo `let gia = batDau;` bên trong hàm rồi trả về đối tượng chứa ba hàm dùng `gia`.",
    },
    {
      id: "la-hoi-van",
      title: "Chuỗi đối xứng",
      prompt:
        "Viết hàm `laDoiXung(s)` trả về `true` nếu chuỗi đọc xuôi và ngược giống nhau, bỏ qua hoa thường và mọi ký tự không phải chữ cái hay chữ số (khoảng trắng, dấu câu). Chuỗi rỗng là đối xứng.",
      starter: "function laDoiXung(s) {\n  // viết code ở đây\n}\n",
      tests: `
test("racecar", () => assert(laDoiXung("racecar") === true));
test("câu có dấu câu", () => assert(laDoiXung("A man, a plan, a canal: Panama") === true));
test("không đối xứng", () => assert(laDoiXung("abc") === false));
test("rỗng", () => assert(laDoiXung("") === true));
test("hoa thường", () => assert(laDoiXung("Aba") === true));
`,
      hint: "Lọc còn chữ và số: `s.toLowerCase().replace(/[^a-z0-9]/g, \"\")`, rồi so với bản đảo ngược.",
    },
    {
      id: "sang-camel-case",
      title: "Sang camelCase",
      prompt:
        "Viết hàm `sangCamelCase(s)` đổi chuỗi các từ cách nhau bởi khoảng trắng thành `camelCase`: từ đầu viết thường, các từ sau viết hoa chữ cái đầu. Bỏ khoảng trắng thừa; chuỗi rỗng trả về chuỗi rỗng.",
      starter: "function sangCamelCase(s) {\n  // viết code ở đây\n}\n",
      tests: `
test("xin chao the gioi", () => assert(sangCamelCase("xin chao the gioi") === "xinChaoTheGioi", "Nhận " + sangCamelCase("xin chao the gioi")));
test("khoảng trắng thừa", () => assert(sangCamelCase("  hello   world ") === "helloWorld", "Nhận " + sangCamelCase("  hello   world ")));
test("viết hoa lẫn lộn", () => assert(sangCamelCase("HELLO wORLD") === "helloWorld", "Nhận " + sangCamelCase("HELLO wORLD")));
test("một từ", () => assert(sangCamelCase("Ten") === "ten"));
test("rỗng", () => assert(sangCamelCase("") === ""));
`,
      hint: "Tách bằng `trim().split(/\\s+/)`, chuyển hết về chữ thường, rồi viết hoa chữ đầu của từ từ vị trí thứ hai trở đi.",
    },
    {
      id: "tron-mang-sap-xep",
      title: "Trộn hai mảng đã sắp xếp",
      prompt:
        "Viết hàm `tronMang(a, b)` nhận hai mảng số đã sắp xếp tăng dần và trả về một mảng mới sắp xếp tăng dần chứa mọi phần tử. Hãy làm bằng cách duyệt hai mảng song song, không gọi `sort`.",
      starter: "function tronMang(a, b) {\n  // viết code ở đây\n}\n",
      tests: `
const eq = (x, y) => JSON.stringify(x) === JSON.stringify(y);
test("xen kẽ", () => assert(eq(tronMang([1, 4, 7], [2, 3, 9]), [1, 2, 3, 4, 7, 9]), "Nhận " + JSON.stringify(tronMang([1, 4, 7], [2, 3, 9]))));
test("một mảng rỗng", () => assert(eq(tronMang([], [1, 2]), [1, 2]) && eq(tronMang([3], []), [3])));
test("phần tử trùng", () => assert(eq(tronMang([1, 2, 2], [2, 3]), [1, 2, 2, 2, 3])));
test("không sửa mảng đầu vào", () => {
  const a = [1, 3];
  const b = [2];
  tronMang(a, b);
  assert(a.length === 2 && b.length === 1, "Mảng đầu vào bị sửa");
});
test("không dùng sort", () => {
  const goc = Array.prototype.sort;
  let goi = false;
  Array.prototype.sort = function () {
    goi = true;
    return goc.apply(this, arguments);
  };
  try {
    tronMang([1, 5], [2, 3]);
  } finally {
    Array.prototype.sort = goc;
  }
  assert(!goi, "Đề bài yêu cầu không dùng sort");
});
`,
      hint: "Giữ hai chỉ số `i` và `j`; mỗi bước lấy phần tử nhỏ hơn đẩy vào kết quả; khi một mảng hết, nối nốt phần còn lại của mảng kia.",
    },
    {
      id: "lay-theo-duong-dan",
      title: "Đọc giá trị theo đường dẫn",
      prompt:
        "Viết hàm `layTheoDuongDan(obj, duongDan, macDinh)` đọc giá trị sâu trong đối tượng theo đường dẫn dạng `\"a.b.c\"`. Nếu bất kỳ mắt xích nào thiếu (hoặc giá trị cuối là `undefined`) thì trả về `macDinh`. Giá trị `0`, `\"\"`, `false` và `null` hợp lệ phải được giữ nguyên.",
      starter: "function layTheoDuongDan(obj, duongDan, macDinh) {\n  // viết code ở đây\n}\n",
      tests: `
const du = { a: { b: { c: 42 } }, soKhong: 0, rong: "", sai: false, rongNull: null, mang: [{ x: 1 }] };
test("đường dẫn sâu", () => assert(layTheoDuongDan(du, "a.b.c") === 42, "Nhận " + layTheoDuongDan(du, "a.b.c")));
test("thiếu mắt xích dùng mặc định", () => assert(layTheoDuongDan(du, "a.x.c", "mặc định") === "mặc định"));
test("giữ giá trị 0", () => assert(layTheoDuongDan(du, "soKhong", 9) === 0, "Nhận " + layTheoDuongDan(du, "soKhong", 9)));
test("giữ chuỗi rỗng và false", () => assert(layTheoDuongDan(du, "rong", "x") === "" && layTheoDuongDan(du, "sai", true) === false));
test("giữ null", () => assert(layTheoDuongDan(du, "rongNull", 1) === null));
test("đi qua mảng bằng chỉ số", () => assert(layTheoDuongDan(du, "mang.0.x") === 1, "Nhận " + layTheoDuongDan(du, "mang.0.x")));
test("gốc là null", () => assert(layTheoDuongDan(null, "a", "m") === "m"));
`,
      hint: "Tách `duongDan.split(\".\")` rồi dùng `reduce` với `?.` ở mỗi bước (`tich?.[khoa]`), cuối cùng dùng `??` để lấy mặc định. Chú ý `??` chỉ thay khi `undefined` hoặc `null`; với `null` hợp lệ bạn cần kiểm tra `=== undefined`.",
    },
  ],
};
