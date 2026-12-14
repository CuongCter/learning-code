import type { SubjectManifest } from "@/core/types";

export const apiRest: SubjectManifest = {
  id: "api-rest",
  title: "API và REST",
  description: "Cách các chương trình nói chuyện với nhau qua mạng và thiết kế API dễ dùng.",
  icon: "AP",
  color: "#0369a1",
  kind: "foundation",
  level: 2,
  usedFor: ["Backend", "Frontend", "Mobile"],
  prerequisites: ["mang-http"],
  supports: ["lesson", "flashcard", "quiz", "exercise"],
  roadmap: [
    {
      id: "dung-api",
      title: "Dùng API",
      lessonIds: ["dung-api-json", "phuong-thuc-crud", "cong-cu-goi-api", "xac-thuc-token"],
    },
    {
      id: "thiet-ke-api",
      title: "Thiết kế API",
      lessonIds: ["tai-nguyen-duong-dan", "phan-trang-loc", "loi-phien-ban"],
    },
  ],
  lessons: [
    { id: "dung-api-json", title: "Dùng API và JSON", slug: "dung-api-json", minutes: 15 },
    { id: "phuong-thuc-crud", title: "Phương thức HTTP và CRUD", slug: "phuong-thuc-crud", minutes: 16 },
    { id: "cong-cu-goi-api", title: "Gọi API với công cụ", slug: "cong-cu-goi-api", minutes: 14 },
    { id: "xac-thuc-token", title: "Xác thực bằng token", slug: "xac-thuc-token", minutes: 18 },
    { id: "tai-nguyen-duong-dan", title: "Tài nguyên và đường dẫn", slug: "tai-nguyen-duong-dan", minutes: 14 },
    { id: "phan-trang-loc", title: "Phân trang và lọc", slug: "phan-trang-loc", minutes: 15 },
    { id: "loi-phien-ban", title: "Xử lý lỗi và phiên bản", slug: "loi-phien-ban", minutes: 15 },
  ],
  cards: [
    {
      id: "api-la-gi",
      front: "API là gì?",
      back: "Hợp đồng cho một chương trình yêu cầu chương trình khác làm việc hoặc cung cấp dữ liệu mà không cần biết bên trong chạy thế nào.",
    },
    {
      id: "api-json-rules",
      front: "JSON chặt hơn đối tượng JavaScript ở điểm nào?",
      back: "Khoá và chuỗi phải dùng nháy kép; không có `undefined`, hàm, chú thích hay dấu phẩy thừa.",
    },
    {
      id: "api-json-types",
      front: "JSON có những kiểu giá trị nào?",
      back: "Chuỗi, số, boolean, `null`, mảng và đối tượng.",
    },
    {
      id: "api-json-parse",
      front: "Khi nào `JSON.parse` ném lỗi?",
      back: "Khi chuỗi sai cú pháp, nên dữ liệu từ bên ngoài cần bọc `try...catch`.",
    },
    {
      id: "api-date",
      front: "Biểu diễn ngày giờ trong JSON thế nào?",
      back: "Chuỗi ISO 8601 như `2026-03-14T09:30:00Z`, `Z` nghĩa là UTC.",
    },
    {
      id: "api-money",
      front: "Vì sao không dùng số thực để lưu tiền?",
      back: "Sai số làm tròn; dùng số nguyên đơn vị nhỏ nhất hoặc chuỗi.",
    },
    {
      id: "api-validate",
      front: "Vì sao phải kiểm tra dữ liệu từ API lúc chạy?",
      back: "Kiểu của TypeScript biến mất sau khi biên dịch, dữ liệu từ mạng có thể sai hình dạng; dùng Zod để xác thực.",
    },
    {
      id: "api-rest",
      front: "REST là gì?",
      back: "Phong cách thiết kế API trên HTTP: tài nguyên có URL, phương thức nói hành động, mỗi request tự mô tả đủ (stateless).",
    },
    {
      id: "api-crud",
      front: "CRUD ứng với phương thức HTTP nào?",
      back: "Create là POST, Read là GET, Update là PUT hoặc PATCH, Delete là DELETE.",
    },
    {
      id: "api-put-patch",
      front: "PUT khác PATCH ở điểm nào?",
      back: "PUT thay thế toàn bộ tài nguyên; PATCH chỉ gửi phần thay đổi.",
    },
    {
      id: "api-201",
      front: "Tạo tài nguyên thành công trả mã gì?",
      back: "`201 Created`, kèm header `Location` và thường là tài nguyên vừa tạo.",
    },
    {
      id: "api-204",
      front: "Mã `204` nghĩa là gì?",
      back: "Thành công và không có body; đừng gọi `res.json()` khi gặp nó.",
    },
    {
      id: "api-where",
      front: "Dữ liệu nên đặt ở đâu trong request?",
      back: "Định danh trong đường dẫn, lọc và phân trang trong query, nội dung trong body, xác thực trong header.",
    },
    {
      id: "api-idem-key",
      front: "Khoá chống trùng (idempotency key) để làm gì?",
      back: "Cho phép thử lại POST an toàn: server nhận ra khoá đã dùng và trả lại kết quả cũ.",
    },
    {
      id: "api-retry",
      front: "Nên thử lại những lỗi nào?",
      back: "Lỗi tạm thời (mạng, 5xx, 429) với thời gian chờ tăng dần; không thử lại 4xx.",
    },
    {
      id: "api-timeout",
      front: "Vì sao phải đặt timeout cho request?",
      back: "Không có timeout thì server treo làm giao diện chờ mãi; dùng `AbortController` hoặc `AbortSignal.timeout`.",
    },
    {
      id: "api-curl",
      front: "Cờ `curl` để gửi POST JSON?",
      back: "`-X POST`, `-H \"Content-Type: application/json\"` và `-d` kèm body.",
    },
    {
      id: "api-copy-curl",
      front: "\"Copy as cURL\" trong DevTools dùng để làm gì?",
      back: "Sao chép đúng request đang lỗi để chạy lại trong terminal hoặc gửi cho người viết API.",
    },
    {
      id: "api-mock",
      front: "Khi backend chưa xong, dùng gì để phát triển frontend?",
      back: "JSON Server hoặc MSW để giả API; MSW còn dùng được trong test.",
    },
    {
      id: "api-authn-authz",
      front: "Xác thực khác phân quyền thế nào?",
      back: "Xác thực: bạn là ai (lỗi 401); phân quyền: bạn được làm gì (lỗi 403); cả hai do server quyết định.",
    },
    {
      id: "api-bearer",
      front: "Bearer token gửi ở đâu?",
      back: "Header `Authorization: Bearer <token>`; ai cầm token đều được coi là chủ của nó.",
    },
    {
      id: "api-jwt",
      front: "JWT gồm những phần nào và có mã hoá không?",
      back: "`header.payload.chữ ký`; payload chỉ mã hoá base64, ai cũng đọc được nên không đặt bí mật vào.",
    },
    {
      id: "api-refresh",
      front: "Vì sao dùng access token ngắn hạn cộng refresh token?",
      back: "Token truy cập lộ thì thiệt hại hạn chế; refresh token sống lâu, đặt trong cookie HttpOnly và thu hồi được.",
    },
    {
      id: "api-token-store",
      front: "Nơi nào nên giữ token trong trình duyệt?",
      back: "Access token trong bộ nhớ, refresh token trong cookie `HttpOnly`; `localStorage` bị mọi script đọc được khi có XSS.",
    },
    {
      id: "api-oauth",
      front: "OAuth 2.0 giải quyết điều gì?",
      back: "Cho phép uỷ quyền cho ứng dụng truy cập giới hạn mà không chia sẻ mật khẩu, qua mã uỷ quyền đổi lấy token.",
    },
    {
      id: "api-naming",
      front: "Quy ước đặt tên đường dẫn REST?",
      back: "Danh từ số nhiều, chữ thường nối bằng gạch ngang, id trong đường dẫn, không dùng động từ.",
    },
    {
      id: "api-nesting",
      front: "Nên lồng tài nguyên sâu đến đâu?",
      back: "Một hoặc hai cấp; sâu hơn thì cho tài nguyên địa chỉ riêng và lọc bằng query.",
    },
    {
      id: "api-list-wrap",
      front: "Vì sao bọc danh sách trong một đối tượng?",
      back: "Để thêm tổng số, trang tiếp theo mà không làm hỏng client cũ; mảng trần không mở rộng được.",
    },
    {
      id: "api-offset",
      front: "Nhược điểm của phân trang offset?",
      back: "Chậm khi trang sâu và dữ liệu trôi khi có thêm hoặc xoá, gây trùng hoặc sót mục.",
    },
    {
      id: "api-cursor",
      front: "Phân trang cursor hơn offset ở đâu?",
      back: "Nhanh dù sâu và ổn định khi dữ liệu đổi, nhưng không nhảy thẳng tới trang bất kỳ.",
    },
    {
      id: "api-page-limit",
      front: "Quy tắc về giới hạn kích thước trang?",
      back: "Mọi endpoint trả danh sách đều phải có giới hạn tối đa ở server.",
    },
    {
      id: "api-error-shape",
      front: "Phản hồi lỗi tốt có những gì?",
      back: "Mã HTTP đúng, mã lỗi cho máy, thông điệp cho người, chi tiết theo trường và mã theo dõi; không lộ stack trace.",
    },
    {
      id: "api-409-422",
      front: "Khác nhau giữa 409 và 422?",
      back: "409 là xung đột trạng thái (email đã tồn tại); 422 là dữ liệu đúng cú pháp nhưng sai nghiệp vụ.",
    },
    {
      id: "api-breaking",
      front: "Thay đổi nào của API là phá vỡ?",
      back: "Xoá hoặc đổi tên trường, đổi kiểu hay ý nghĩa, thêm tham số bắt buộc; thêm trường tuỳ chọn thì an toàn.",
    },
    {
      id: "api-version",
      front: "Cách đánh phiên bản API phổ biến nhất?",
      back: "Trong đường dẫn như `/v1/bai-viet`, kèm lộ trình ngừng hỗ trợ có thời hạn.",
    },
    {
      id: "api-robust-client",
      front: "Client bền vững xử lý trường lạ thế nào?",
      back: "Bỏ qua trường lạ, ghim phiên bản và đọc changelog trước khi nâng cấp.",
    },
  ],
  quizzes: [
    {
      id: "q-api-1",
      prompt: "Chuỗi nào là JSON hợp lệ?",
      options: ["`{ten: 'Lan'}`", "`{'ten': 'Lan'}`", "`{\"ten\": \"Lan\"}`"],
      answerIndex: 2,
      explanation: "JSON bắt buộc nháy kép cho cả khoá lẫn chuỗi.",
    },
    {
      id: "q-api-2",
      prompt: "Giá trị nào KHÔNG có trong JSON?",
      options: ["`undefined`", "`null`", "mảng"],
      answerIndex: 0,
      explanation: "Có sáu loại: chuỗi, số, boolean, null, mảng, đối tượng.",
    },
    {
      id: "q-api-3",
      prompt: "`fetch` nhận mã 500. Điều gì xảy ra với Promise?",
      options: ["Bị từ chối tự động", "Vẫn thành công, cần kiểm tra `res.ok`", "Treo mãi"],
      answerIndex: 1,
      explanation: "Chỉ lỗi mạng mới làm Promise bị từ chối.",
    },
    {
      id: "q-api-4",
      prompt: "REST dùng gì để diễn tả hành động trên tài nguyên?",
      options: ["Động từ trong đường dẫn", "Tên file", "Phương thức HTTP"],
      answerIndex: 2,
      explanation: "Đường dẫn là danh từ; phương thức nói hành động.",
    },
    {
      id: "q-api-5",
      prompt: "Cặp phương thức và đường dẫn nào đúng chuẩn REST?",
      options: ["`GET /xoaBaiViet?id=5`", "`DELETE /bai-viet/5`", "`POST /deletePost/5`"],
      answerIndex: 1,
      explanation: "Không dùng động từ trong đường dẫn và không dùng GET để xoá.",
    },
    {
      id: "q-api-6",
      prompt: "Sửa chỉ tiêu đề của một bài, nên dùng?",
      options: ["`PATCH`", "`PUT` gửi cả bài", "`POST` tạo mới"],
      answerIndex: 0,
      explanation: "PATCH chỉ gửi phần thay đổi.",
    },
    {
      id: "q-api-7",
      prompt: "Xoá thành công thường trả mã nào?",
      options: ["201", "301", "204"],
      answerIndex: 2,
      explanation: "204 là thành công không có nội dung.",
    },
    {
      id: "q-api-8",
      prompt: "Thử lại `POST /don-hang` khi mạng lỗi có thể gây ra điều gì nếu thiếu khoá chống trùng?",
      options: ["Tạo hai đơn hàng", "Không có gì", "Xoá đơn cũ"],
      answerIndex: 0,
      explanation: "POST không idempotent.",
    },
    {
      id: "q-api-9",
      prompt: "Nên thử lại lỗi nào?",
      options: ["400", "503 và lỗi mạng", "404"],
      answerIndex: 1,
      explanation: "Lỗi 4xx sẽ lặp lại vô ích; lỗi tạm thời mới đáng thử lại.",
    },
    {
      id: "q-api-10",
      prompt: "Cách gửi token đúng cho API?",
      options: ["Trong đường dẫn URL", "Trong query `?token=...`", "Header `Authorization: Bearer ...`"],
      answerIndex: 2,
      explanation: "URL lọt vào lịch sử và log.",
    },
    {
      id: "q-api-11",
      prompt: "Trong JWT, payload có được mã hoá không?",
      options: ["Có, hoàn toàn bí mật", "Không, chỉ mã hoá base64 nên ai cũng đọc được", "Chỉ khi dùng HTTPS"],
      answerIndex: 1,
      explanation: "Chữ ký chống sửa đổi chứ không che nội dung.",
    },
    {
      id: "q-api-12",
      prompt: "Frontend đọc quyền `admin` trong JWT để ẩn nút. Điều này?",
      options: ["Chỉ tiện lợi; server vẫn phải kiểm tra quyền", "Đủ để bảo mật", "Bắt buộc phải bỏ"],
      answerIndex: 0,
      explanation: "Phân quyền thật phải ở server.",
    },
    {
      id: "q-api-13",
      prompt: "Người dùng đã đăng nhập nhưng không có quyền xoá. Mã đúng?",
      options: ["401", "200", "403"],
      answerIndex: 2,
      explanation: "401 là chưa xác thực.",
    },
    {
      id: "q-api-14",
      prompt: "Vì sao access token nên sống ngắn?",
      options: ["Nếu bị lộ thì thiệt hại hạn chế", "Để nhẹ hơn", "Để giảm dung lượng"],
      answerIndex: 0,
      explanation: "Refresh token giúp người dùng không phải đăng nhập lại.",
    },
    {
      id: "q-api-15",
      prompt: "Nơi nào KHÔNG nên đặt token dài hạn nếu có thể tránh?",
      options: ["Cookie `HttpOnly`", "`localStorage`", "Bộ nhớ của tab"],
      answerIndex: 1,
      explanation: "Mọi script chạy trong trang đều đọc được `localStorage`.",
    },
    {
      id: "q-api-16",
      prompt: "Đường dẫn nào theo quy ước REST?",
      options: ["`/layBinhLuanCuaBai/5`", "`/BaiViet_5`", "`/bai-viet/5/binh-luan`"],
      answerIndex: 2,
      explanation: "Danh từ số nhiều, nối gạch ngang, lồng nhẹ.",
    },
    {
      id: "q-api-17",
      prompt: "Vì sao bọc mảng kết quả trong một đối tượng?",
      options: ["Để giảm dung lượng", "Có chỗ thêm tổng số hoặc trang tiếp mà không phá client cũ", "Vì JSON cấm mảng ở gốc"],
      answerIndex: 1,
      explanation: "Mảng trần không mở rộng được.",
    },
    {
      id: "q-api-18",
      prompt: "Phân trang offset dễ gặp vấn đề gì trên feed liên tục có bài mới?",
      options: ["Một mục xuất hiện lặp lại giữa các trang", "Không phân trang được", "Mất kết nối"],
      answerIndex: 0,
      explanation: "Chèn mục mới ở đầu đẩy các mục xuống.",
    },
    {
      id: "q-api-19",
      prompt: "Phân trang cursor phù hợp nhất với?",
      options: ["Nhảy tới trang 50 bất kỳ", "Bảng 20 dòng", "Cuộn vô hạn trên dữ liệu lớn"],
      answerIndex: 2,
      explanation: "Cursor nhanh và ổn định nhưng chỉ đi tiếp hoặc lùi.",
    },
    {
      id: "q-api-20",
      prompt: "Công thức số trang khi có `tong` mục và `moiTrang`?",
      options: ["`Math.ceil(tong / moiTrang)`", "`Math.floor(tong / moiTrang)`", "`tong * moiTrang`"],
      answerIndex: 0,
      explanation: "Trang cuối thường chưa đầy nên cần làm tròn lên.",
    },
    {
      id: "q-api-21",
      prompt: "Khi người dùng đổi bộ lọc, trang đang xem nên?",
      options: ["Giữ nguyên số trang", "Quay về trang 1", "Chuyển sang trang cuối"],
      answerIndex: 1,
      explanation: "Kết quả mới có thể ít hơn số trang hiện tại.",
    },
    {
      id: "q-api-22",
      prompt: "Phản hồi lỗi nào TỆ nhất?",
      options: ["`422` kèm chi tiết từng trường", "`404` kèm mã lỗi", "`200 OK` với `{ \"ok\": false }`"],
      answerIndex: 2,
      explanation: "Mã HTTP phải phản ánh kết quả.",
    },
    {
      id: "q-api-23",
      prompt: "Không nên trả gì trong thông báo lỗi cho người ngoài?",
      options: ["Mã theo dõi", "Stack trace và câu SQL", "Tên trường sai"],
      answerIndex: 1,
      explanation: "Đó là thông tin cho kẻ tấn công; ghi vào log phía server.",
    },
    {
      id: "q-api-24",
      prompt: "Thay đổi nào của API là phá vỡ?",
      options: ["Đổi tên trường `ten` thành `hoTen`", "Thêm trường tuỳ chọn trong response", "Thêm endpoint mới"],
      answerIndex: 0,
      explanation: "Client cũ đang đọc `ten` sẽ hỏng.",
    },
    {
      id: "q-api-25",
      prompt: "Client bền vững xử lý trường lạ trong response thế nào?",
      options: ["Báo lỗi", "Xoá khỏi dữ liệu", "Bỏ qua"],
      answerIndex: 2,
      explanation: "Nhờ vậy API thêm trường được mà không làm hỏng client.",
    },
    {
      id: "q-api-26",
      prompt: "Gặp mã 429 nên làm gì?",
      options: ["Chờ theo `Retry-After` rồi thử lại", "Gọi lại ngay liên tục", "Bỏ qua lỗi"],
      answerIndex: 0,
      explanation: "Gọi dồn dập làm tình hình tệ hơn.",
    },
    {
      id: "q-api-27",
      prompt: "Gỡ lỗi giao diện không hiện dữ liệu, bước đầu hợp lý là?",
      options: ["Viết lại toàn bộ component", "Xem tab Network: có request không, mã gì, body gì", "Xoá cache hệ điều hành"],
      answerIndex: 1,
      explanation: "Tách lỗi API khỏi lỗi giao diện.",
    },
    {
      id: "q-api-28",
      prompt: "`curl` gọi được nhưng `fetch` trong trang bị chặn. Nghi ngờ gì?",
      options: ["Sai mật khẩu", "Hết RAM", "Server thiếu header CORS"],
      answerIndex: 2,
      explanation: "CORS chỉ áp dụng cho trình duyệt.",
    },
  ],
  exercises: [
    {
      id: "tao-query-string",
      title: "Tạo query string",
      prompt:
        "Viết hàm `taoQuery(tham)` nhận một đối tượng và trả về chuỗi truy vấn bắt đầu bằng `?`. Bỏ qua các khoá có giá trị `null`, `undefined` hoặc chuỗi rỗng. Giá trị là mảng thì lặp lại khoá cho từng phần tử (`{ tag: [\"a\", \"b\"] }` cho `tag=a&tag=b`). Mã hoá khoá và giá trị bằng `encodeURIComponent`. Giữ nguyên thứ tự khoá. Nếu không còn tham số nào thì trả về chuỗi rỗng `\"\"` (không có `?`). Số và boolean được đổi thành chuỗi.",
      starter: "function taoQuery(tham) {\n  // viết code ở đây\n}\n",
      tests: `
test("cơ bản", () => assert(taoQuery({ q: "react", trang: 2 }) === "?q=react&trang=2", "Nhận " + taoQuery({ q: "react", trang: 2 })));
test("bỏ giá trị rỗng", () => assert(taoQuery({ a: null, b: undefined, c: "", d: 0 }) === "?d=0", "Nhận " + taoQuery({ a: null, b: undefined, c: "", d: 0 })));
test("mảng lặp khoá", () => assert(taoQuery({ tag: ["a", "b"] }) === "?tag=a&tag=b"));
test("mã hoá ký tự đặc biệt", () => assert(taoQuery({ q: "xin chào & bạn" }) === "?q=" + encodeURIComponent("xin chào & bạn")));
test("boolean thành chuỗi", () => assert(taoQuery({ dangMo: false }) === "?dangMo=false"));
test("không có tham số", () => assert(taoQuery({}) === "" && taoQuery({ a: null }) === ""));
`,
      hint: "Lặp `Object.entries(tham)`, đưa mọi giá trị về mảng (`[].concat(v)`), lọc giá trị rỗng, rồi `map` thành `encodeURIComponent(k) + \"=\" + encodeURIComponent(x)` và `join(\"&\")`.",
    },
    {
      id: "phan-trang-cursor",
      title: "Phân trang bằng con trỏ",
      prompt:
        "Viết hàm `trangTiep(ds, sau, limit)`. `ds` là mảng đối tượng có `id` (số) đã sắp xếp tăng dần. `sau` là `id` của mục cuối ở trang trước (hoặc `null` cho trang đầu). Trả về `{ du, conTiep, conTroTiep }`: `du` là tối đa `limit` mục có `id` lớn hơn `sau`; `conTiep` là `true` nếu còn mục sau trang này; `conTroTiep` là `id` của mục cuối trong `du` nếu còn trang tiếp, ngược lại là `null`.",
      starter: "function trangTiep(ds, sau, limit) {\n  // viết code ở đây\n}\n",
      tests: `
const ds = [1, 2, 3, 4, 5, 6, 7].map((id) => ({ id }));
const ids = (r) => r.du.map((x) => x.id).join(",");
test("trang đầu", () => { const r = trangTiep(ds, null, 3); assert(ids(r) === "1,2,3" && r.conTiep === true && r.conTroTiep === 3, "Nhận " + JSON.stringify(r)); });
test("trang giữa", () => { const r = trangTiep(ds, 3, 3); assert(ids(r) === "4,5,6" && r.conTroTiep === 6); });
test("trang cuối không còn tiếp", () => { const r = trangTiep(ds, 6, 3); assert(ids(r) === "7" && r.conTiep === false && r.conTroTiep === null, "Nhận " + JSON.stringify(r)); });
test("vừa hết đúng một trang", () => { const r = trangTiep(ds, 4, 3); assert(ids(r) === "5,6,7" && r.conTiep === false && r.conTroTiep === null, "Nhận " + JSON.stringify(r)); });
test("danh sách rỗng", () => { const r = trangTiep([], null, 5); assert(r.du.length === 0 && r.conTiep === false && r.conTroTiep === null); });
test("sau vượt quá mục cuối", () => assert(trangTiep(ds, 99, 3).du.length === 0));
`,
      hint: "Lọc `ds.filter((x) => sau === null || x.id > sau)`, lấy `slice(0, limit)` cho `du`, và `conTiep = conLai.length > limit`.",
    },
  ],
};
