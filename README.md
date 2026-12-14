# Learning Code

Nền tảng tự học lập trình bằng tiếng Việt, tổ chức theo **lộ trình nghề nghiệp**. Mỗi môn có bài học kèm ví dụ, thẻ ôn tập lặp lại ngắt quãng, câu hỏi trắc nghiệm và bài tập code chạy ngay trong trình duyệt. Tiến độ của từng người được lưu trên Firebase.

## Tính năng

- **Lộ trình nghề nghiệp**: 11 hướng (Frontend, Backend, Fullstack, AI/ML, Data Engineer, Data Analyst, Mobile, DevOps, Game, An ninh mạng, Nhúng). Mỗi lộ trình chia thành các chặng, mỗi môn đánh dấu **bắt buộc** hoặc **nên học** kèm lý do.
- **Môn học** gồm ba loại: nền tảng (tư duy, mạng, Git...), ngôn ngữ (JavaScript, Python, Java...) và công nghệ (React, Docker...). Môn có điều kiện tiên quyết rõ ràng.
- **Bài học MDX** với ví dụ code được tô màu, bảng, và demo tương tác nhúng trong bài.
- **Thẻ ôn tập (flashcard)** dùng thuật toán lặp lại ngắt quãng SM-2: thẻ nào khó sẽ quay lại sớm hơn.
- **Câu hỏi trắc nghiệm** có giải thích, lưu kết quả theo từng môn.
- **Bài tập code** (JavaScript và TypeScript): viết lời giải trong trình duyệt, chạy bộ test tự động và nhận kết quả từng ca kiểm tra, có gợi ý.
- **Theo dõi tiến độ**: bài đã học, bài tập đã giải, chuỗi ngày học liên tiếp (streak).
- **Đăng nhập** bằng Firebase Authentication; dữ liệu mỗi người tách riêng và chỉ chính chủ đọc ghi được.

## Nội dung hiện có

Lộ trình **Frontend** đã có nội dung đầy đủ cho mọi môn:

| Môn | Bài | Thẻ | Quiz | Bài tập |
| --- | --- | --- | --- | --- |
| Tư duy lập trình | 10 | 44 | 35 | 2 |
| Terminal và Linux | 6 | 35 | 30 | |
| Git | 6 | 31 | 28 | |
| Web cơ bản (HTML, CSS) | 13 | 20 | 27 | |
| Mạng và HTTP | 6 | 35 | 28 | 2 |
| JavaScript | 14 | 29 | 37 | có |
| TypeScript | 12 | 54 | 42 | 6 |
| React | 12 | 28 | 33 | 5 |
| API và REST | 7 | 36 | 28 | 2 |
| Kiểm thử phần mềm | 6 | 34 | 30 | 2 |
| Bảo mật ứng dụng | 6 | 42 | 30 | 2 |

Các lộ trình và môn còn lại (Backend, AI, Data, Mobile, DevOps, Game...) mới ở dạng **đề cương**: có cấu trúc chặng và danh sách bài nhưng chưa có nội dung, hiển thị là "sắp ra mắt".

## Công nghệ

- **Next.js 16** (App Router) và **React 19**, TypeScript.
- **Tailwind CSS 4** cho giao diện.
- **MDX** (`@next/mdx`, `remark-gfm`) cho bài học; **rehype-pretty-code** với **Shiki** để tô màu code.
- **Firebase**: Authentication và Cloud Firestore.
- **sucrase** để bỏ kiểu TypeScript khi chạy bài tập trong trình duyệt.
- **ESLint** và bộ test của Node (`node --test`).

> Phiên bản Next.js này có thay đổi so với tài liệu cũ. Xem `AGENTS.md` và `node_modules/next/dist/docs/` trước khi sửa code liên quan tới Next.js.

## Cài đặt và chạy

Yêu cầu: Node.js 20 trở lên.

```bash
npm install
cp .env.example .env.local     # rồi điền cấu hình Firebase
npm run dev
```

Mở http://localhost:3000 và đăng nhập.

### Cấu hình Firebase

Tạo dự án Firebase, bật **Authentication** và **Cloud Firestore**, rồi điền các biến trong `.env.local`:

| Biến | Ý nghĩa |
| --- | --- |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Khoá API của ứng dụng web |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Tên miền đăng nhập |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | ID dự án |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | ID ứng dụng web |
| `NEXT_PUBLIC_USE_EMULATORS` | `true` để dùng Firebase Emulator, `false` để dùng dự án thật |

Các giá trị này là cấu hình công khai của ứng dụng web; việc bảo vệ dữ liệu nằm ở **quy tắc Firestore**, không phải ở việc giấu khoá. Không commit `.env.local`.

### Quy tắc Firestore

Toàn bộ dữ liệu học nằm dưới `users/{uid}` và chỉ chính chủ được đọc, ghi (xem `firestore.rules`). Quy tắc này **phải được publish lên dự án Firebase**; nếu không, ứng dụng sẽ báo "Missing or insufficient permissions" khi lưu. Triển khai bằng Firebase Console (dán nội dung `firestore.rules`) hoặc Firebase CLI.

### Chạy với emulator (không đụng dữ liệu thật)

```bash
# đặt NEXT_PUBLIC_USE_EMULATORS=true trong .env.local
npx firebase-tools emulators:start
npm run dev
```

Cổng mặc định: Auth 9099, Firestore 8080, giao diện emulator 4000.

## Lệnh thường dùng

```bash
npm run dev       # chạy môi trường phát triển
npm run build     # build production
npm start         # chạy bản đã build
npm run lint      # kiểm tra ESLint
npm test          # chạy toàn bộ test
npx tsc --noEmit  # kiểm tra kiểu
```

## Cấu trúc dự án

```text
src/
  app/              Trang và layout (App Router)
    (app)/          Khu vực sau đăng nhập: trang chủ, lộ trình, môn học,
                    bài học, luyện tập, quiz, ôn tập
    login/          Đăng nhập
  core/             Phần lõi dùng chung
    types.ts        Kiểu dữ liệu: SubjectManifest, CareerPath, Lesson...
    registry.ts     Danh sách các môn đã có nội dung
    catalog.ts      Gom môn có nội dung và môn đề cương
    auth/           Đăng nhập (AuthProvider)
    firebase/       Khởi tạo Firebase client
    progress/       Tiến độ bài học, bài tập, streak
    srs/            Thẻ ôn tập và thuật toán SM-2
    quiz/           Lưu kết quả quiz
    runner/         Sandbox chạy bài tập và chấm test
    ui/             Thành phần giao diện (quiz, bài tập, ôn tập, demo...)
  paths/paths.ts    Định nghĩa các lộ trình nghề nghiệp
  subjects/         Mỗi môn một thư mục
    <môn>/manifest.ts   Metadata, lộ trình bài, thẻ, quiz, bài tập
    <môn>/content/*.mdx Nội dung từng bài
    languages.ts, foundations.ts, techs.ts   Đề cương các môn chưa có nội dung
  tests/            Test nội dung và lời giải bài tập
firestore.rules     Quy tắc bảo mật Firestore
firebase.json       Cấu hình emulator
```

### Dữ liệu trong Firestore

```text
users/{uid}/lessonProgress/{subject__lesson}   bài đã học
users/{uid}/exerciseProgress/{subject__bài}    bài tập đã giải
users/{uid}/cards/{subject__thẻ}               trạng thái ôn tập SM-2
users/{uid}/quizResults/{subject}              kết quả quiz theo môn
users/{uid}/stats/{yyyy-mm-dd}                 hoạt động theo ngày (streak)
```

## Thêm một môn học

1. Tạo thư mục `src/subjects/<id>/` với `manifest.ts` (kiểu `SubjectManifest`) và `content/<bài>.mdx`.
2. Trong manifest khai báo: thông tin môn, `prerequisites` (mảng, có thể rỗng), `roadmap` (các chặng và bài), `lessons`, `cards`, `quizzes` và tuỳ chọn `exercises`.
3. Nếu môn từng là đề cương, xoá khối `outline({ id: "<id>" ... })` tương ứng trong `src/subjects/{languages,foundations,techs}.ts`.
4. Đăng ký manifest trong `src/core/registry.ts`.
5. Với bài tập, thêm lời giải mẫu vào `src/tests/solutions/<id>.ts` và đăng ký trong `src/tests/exercises.test.ts`.
6. Chạy `npm test`.

Môn không được import chéo bằng đường dẫn tương đối sang môn khác (ESLint chặn); file dữ liệu trong `core`, `paths` và `subjects/*.ts` dùng import tương đối có đuôi `.ts` để chạy được dưới `node --test`.

### Chuẩn chất lượng được test tự động kiểm tra

- Mỗi bài có tối thiểu 450 từ, mục `## Tóm tắt`, thời lượng đọc từ 5 phút, và mọi khối code đều ghi ngôn ngữ.
- Không có `TODO`, `FIXME` hay văn bản mẫu trong bài.
- Mỗi môn có ít nhất 15 thẻ (mặt trước kết thúc bằng `?`) và 20 câu quiz; mỗi quiz có từ 3 lựa chọn, có giải thích, và đáp án đúng không dồn vào một vị trí.
- Mỗi bài xuất hiện đúng một lần trong lộ trình của môn.
- Mỗi bài tập: lời giải mẫu phải qua toàn bộ test (tối thiểu 3 ca), đoạn khởi đầu phải **không** qua, có gợi ý và mô tả đủ rõ.

## Bài tập chạy thế nào

Code của người học được bỏ kiểu bằng sucrase rồi chạy trong một sandbox ở phía trình duyệt cùng với các hàm `test(tên, hàm)` và `assert(điều kiện, thông báo)`. Bộ chạy hiện chỉ hỗ trợ test đồng bộ và chỉ dùng cho bài tập logic JavaScript/TypeScript; các môn cần môi trường khác (Python, Java, SQL...) sẽ cần hạ tầng riêng.

## Đóng góp và quy ước

- Nội dung và giao diện bằng tiếng Việt.
- Commit theo từng môn hoặc từng giai đoạn, thông điệp dạng `feat: ...`.
- Trước khi đẩy code: `npm test`, `npx tsc --noEmit`, `npm run lint` và `npm run build` đều phải sạch.
