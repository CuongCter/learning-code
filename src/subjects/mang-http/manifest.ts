import type { SubjectManifest } from "@/core/types";

export const mangHttp: SubjectManifest = {
  id: "mang-http",
  title: "Mạng và HTTP",
  description: "Dữ liệu đi từ trình duyệt đến máy chủ như thế nào: IP, DNS, TCP, HTTP, HTTPS.",
  icon: "NW",
  color: "#1d4ed8",
  kind: "foundation",
  level: 1,
  usedFor: ["Web", "Backend", "DevOps", "Bảo mật"],
  prerequisites: [],
  supports: ["lesson", "flashcard", "quiz", "exercise"],
  roadmap: [
    {
      id: "nen-mang",
      title: "Nền mạng",
      lessonIds: ["ip-cong-dns", "tcp-udp", "client-server"],
    },
    {
      id: "http",
      title: "HTTP",
      lessonIds: ["request-response", "header-cookie", "https"],
    },
  ],
  lessons: [
    { id: "ip-cong-dns", title: "IP, cổng và DNS", slug: "ip-cong-dns", minutes: 15 },
    { id: "tcp-udp", title: "TCP và UDP", slug: "tcp-udp", minutes: 14 },
    { id: "client-server", title: "Mô hình client và server", slug: "client-server", minutes: 15 },
    { id: "request-response", title: "Request, response và status code", slug: "request-response", minutes: 17 },
    { id: "header-cookie", title: "Header, cookie và CORS", slug: "header-cookie", minutes: 17 },
    { id: "https", title: "HTTPS và chứng chỉ", slug: "https", minutes: 16 },
  ],
  cards: [
    {
      id: "net-packet",
      front: "Dữ liệu đi qua mạng dưới dạng gì?",
      back: "Gói tin (packet) nhỏ, đi theo nhiều đường qua các router rồi được ghép lại ở đích.",
    },
    {
      id: "net-ipv4",
      front: "IPv4 trông thế nào và có hạn chế gì?",
      back: "Bốn số từ 0 đến 255 như `203.0.113.10`; chỉ có khoảng 4,3 tỷ địa chỉ nên không đủ, IPv6 ra đời để thay thế.",
    },
    {
      id: "net-private",
      front: "Địa chỉ IP riêng tư là gì?",
      back: "Dải chỉ dùng trong mạng nội bộ (như `192.168.x.x`, `10.x.x.x`); router dùng NAT để nhiều thiết bị chia sẻ một IP công khai.",
    },
    {
      id: "net-localhost",
      front: "`127.0.0.1` hay `localhost` là gì?",
      back: "Địa chỉ loopback, trỏ về chính máy bạn.",
    },
    {
      id: "net-cidr",
      front: "`192.168.1.0/24` nghĩa là gì?",
      back: "24 bit đầu là phần mạng cố định, nên mạng chứa tối đa 254 thiết bị.",
    },
    {
      id: "net-port",
      front: "Cổng (port) dùng để làm gì?",
      back: "Phân biệt chương trình nào trên máy nhận dữ liệu; số từ 0 đến 65535, hai chương trình không nghe chung một cổng.",
    },
    {
      id: "net-ports-common",
      front: "Các cổng quen thuộc?",
      back: "22 SSH, 53 DNS, 80 HTTP, 443 HTTPS, 5432 PostgreSQL, 3306 MySQL.",
    },
    {
      id: "net-dns",
      front: "DNS làm gì?",
      back: "Đổi tên miền thành địa chỉ IP, qua chuỗi truy vấn có bộ nhớ đệm.",
    },
    {
      id: "net-dns-records",
      front: "Các loại bản ghi DNS thường gặp?",
      back: "A (IPv4), AAAA (IPv6), CNAME (bí danh), MX (nhận email), TXT (văn bản, xác minh quyền sở hữu).",
    },
    {
      id: "net-ttl",
      front: "TTL của DNS ảnh hưởng gì?",
      back: "Thời gian bản ghi được lưu đệm; đổi DNS lan truyền chậm theo TTL, nên hạ TTL trước khi chuyển máy chủ.",
    },
    {
      id: "net-layers",
      front: "Bốn tầng của mô hình mạng đơn giản?",
      back: "Ứng dụng (HTTP), giao vận (TCP, UDP), mạng (IP), liên kết (Ethernet, Wi-Fi); mỗi tầng dựa vào tầng dưới.",
    },
    {
      id: "net-tcp",
      front: "TCP bảo đảm điều gì?",
      back: "Dữ liệu đến đầy đủ, đúng thứ tự, không trùng, và tốc độ gửi được điều tiết; đổi lại có độ trễ thiết lập.",
    },
    {
      id: "net-handshake",
      front: "Bắt tay ba bước của TCP là gì?",
      back: "SYN, SYN-ACK, ACK: tốn một vòng đi và về trước khi gửi byte dữ liệu đầu tiên.",
    },
    {
      id: "net-udp",
      front: "UDP khác TCP ở điểm nào?",
      back: "Không kết nối, không gửi lại, không sắp xếp; nhẹ và độ trễ thấp, hợp với gọi video, game, DNS.",
    },
    {
      id: "net-refused",
      front: "`Connection refused` và `timed out` khác nhau thế nào?",
      back: "Refused: máy đích nhận nhưng không có chương trình nghe cổng đó; timed out: không có phản hồi, thường do tường lửa hoặc mạng đứt.",
    },
    {
      id: "net-client-server",
      front: "Client và server là gì?",
      back: "Client chủ động gửi yêu cầu, server lắng nghe và trả lời; là vai trò chứ không phải loại máy.",
    },
    {
      id: "net-url",
      front: "URL gồm những phần nào?",
      back: "Giao thức, host, cổng, đường dẫn, chuỗi truy vấn và mảnh (fragment sau `#`, không gửi lên server).",
    },
    {
      id: "net-flow",
      front: "Điều gì xảy ra khi gõ một địa chỉ và bấm Enter?",
      back: "DNS, TCP, TLS, request HTTP, response, rồi trình duyệt dựng trang và tải thêm tài nguyên.",
    },
    {
      id: "net-trust",
      front: "Vì sao server không được tin dữ liệu từ client?",
      back: "Người dùng sửa được mọi thứ ở trình duyệt; kiểm tra ở client chỉ để thuận tiện, server luôn kiểm tra lại.",
    },
    {
      id: "net-latency",
      front: "Độ trễ khác băng thông thế nào?",
      back: "Độ trễ là thời gian một gói đi và về; băng thông là lượng dữ liệu mỗi giây. Nhiều file nhỏ bị độ trễ chi phối, file lớn bị băng thông chi phối.",
    },
    {
      id: "net-method",
      front: "Bốn phương thức HTTP chính và ý nghĩa?",
      back: "GET lấy, POST tạo hoặc thực hiện hành động, PUT thay thế toàn bộ, PATCH sửa một phần, DELETE xoá.",
    },
    {
      id: "net-idempotent",
      front: "Idempotent nghĩa là gì và vì sao quan trọng?",
      back: "Gọi một hay nhiều lần cho cùng kết quả (GET, PUT, DELETE); POST không như vậy nên thử lại cần khoá chống trùng.",
    },
    {
      id: "net-get-safe",
      front: "Vì sao không dùng GET để xoá dữ liệu?",
      back: "GET được coi là an toàn nên trình duyệt, công cụ thu thập và cache gọi nó tự do.",
    },
    {
      id: "net-status-groups",
      front: "Năm nhóm mã trạng thái HTTP?",
      back: "1xx thông tin, 2xx thành công, 3xx chuyển hướng, 4xx lỗi client, 5xx lỗi server.",
    },
    {
      id: "net-401-403",
      front: "Khác nhau giữa 401 và 403?",
      back: "401: chưa xác thực (chưa đăng nhập hoặc token sai); 403: biết bạn là ai nhưng không được phép.",
    },
    {
      id: "net-301-302",
      front: "Khác nhau giữa 301 và 302?",
      back: "301 chuyển hướng vĩnh viễn và được ghi nhớ; 302 là tạm thời.",
    },
    {
      id: "net-fetch-ok",
      front: "Vì sao phải kiểm tra `res.ok` với `fetch`?",
      back: "`fetch` không từ chối Promise với mã 4xx và 5xx, chỉ lỗi mạng mới gây lỗi.",
    },
    {
      id: "net-cookie",
      front: "Cookie hoạt động thế nào?",
      back: "Server gửi `Set-Cookie`, trình duyệt lưu và tự gửi lại bằng header `Cookie` ở các request sau tới cùng nơi.",
    },
    {
      id: "net-cookie-flags",
      front: "Ba thuộc tính bảo mật của cookie xác thực?",
      back: "`HttpOnly` (JS không đọc được), `Secure` (chỉ qua HTTPS), `SameSite` (hạn chế gửi chéo trang, chống CSRF).",
    },
    {
      id: "net-cache",
      front: "`no-cache` và `no-store` khác nhau thế nào?",
      back: "`no-cache` vẫn lưu nhưng phải hỏi lại server; `no-store` tuyệt đối không lưu.",
    },
    {
      id: "net-etag",
      front: "ETag và mã 304 hoạt động thế nào?",
      back: "Client gửi `If-None-Match` kèm ETag; nếu nội dung chưa đổi, server trả 304 không kèm body.",
    },
    {
      id: "net-cors",
      front: "CORS là gì và sửa ở đâu?",
      back: "Cách server cho phép trang nguồn gốc khác đọc phản hồi bằng header; lỗi hiện ở trình duyệt nhưng phải sửa ở server.",
    },
    {
      id: "net-tls",
      front: "HTTPS bảo đảm những gì?",
      back: "Mã hoá, toàn vẹn và xác thực máy chủ; là HTTP chạy trong TLS ở cổng 443.",
    },
    {
      id: "net-cert",
      front: "Trình duyệt kiểm tra điều gì ở chứng chỉ?",
      back: "Chuỗi chữ ký dẫn về CA gốc tin cậy, tên miền khớp, còn hạn và chưa bị thu hồi.",
    },
    {
      id: "net-hsts",
      front: "HSTS để làm gì?",
      back: "Bắt trình duyệt luôn dùng HTTPS với trang của bạn, chống bị hạ xuống HTTP.",
    },
  ],
  quizzes: [
    {
      id: "q-net-1",
      prompt: "Địa chỉ nào là địa chỉ riêng tư?",
      options: ["`8.8.8.8`", "`203.0.113.10`", "`192.168.1.20`"],
      answerIndex: 2,
      explanation: "Dải `192.168.x.x`, `10.x.x.x` và `172.16-31.x.x` chỉ dùng trong mạng nội bộ.",
    },
    {
      id: "q-net-2",
      prompt: "Cổng mặc định của HTTPS?",
      options: ["443", "80", "22"],
      answerIndex: 0,
      explanation: "80 là HTTP, 22 là SSH.",
    },
    {
      id: "q-net-3",
      prompt: "Mở được trang bằng IP nhưng không mở được bằng tên miền. Nghi ngờ gì trước?",
      options: ["Lỗi cáp mạng", "Lỗi DNS", "Hết dung lượng ổ đĩa"],
      answerIndex: 1,
      explanation: "IP đến được nghĩa là đường mạng ổn; bước đổi tên thành IP có vấn đề.",
    },
    {
      id: "q-net-4",
      prompt: "Vì sao đổi bản ghi DNS không có tác dụng ngay với mọi người?",
      options: ["DNS chỉ cập nhật mỗi năm", "Trình duyệt chặn thay đổi", "Bộ nhớ đệm lưu theo TTL"],
      answerIndex: 2,
      explanation: "Các resolver giữ kết quả cũ đến khi TTL hết hạn.",
    },
    {
      id: "q-net-5",
      prompt: "Bản ghi DNS nào chỉ máy chủ nhận email của tên miền?",
      options: ["A", "MX", "CNAME"],
      answerIndex: 1,
      explanation: "A trỏ tới IPv4; CNAME là bí danh.",
    },
    {
      id: "q-net-6",
      prompt: "Hai server cùng nghe cổng 3000 trên một máy sẽ ra sao?",
      options: ["Chương trình thứ hai báo cổng đã được dùng", "Cả hai chạy bình thường", "Hệ điều hành tự đổi cổng"],
      answerIndex: 0,
      explanation: "Một cổng chỉ gắn với một chương trình.",
    },
    {
      id: "q-net-7",
      prompt: "TCP bắt tay ba bước gồm những gói nào?",
      options: ["GET, POST, PUT", "HELLO, OK, BYE", "SYN, SYN-ACK, ACK"],
      answerIndex: 2,
      explanation: "Tốn một vòng đi về trước khi gửi dữ liệu.",
    },
    {
      id: "q-net-8",
      prompt: "Ứng dụng nào phù hợp nhất với UDP?",
      options: ["Gọi video thời gian thực", "Tải file cài đặt", "Gửi email"],
      answerIndex: 0,
      explanation: "Gói đến muộn trong cuộc gọi vô ích, nên chấp nhận mất thay vì chờ gửi lại.",
    },
    {
      id: "q-net-9",
      prompt: "`Connection refused` thường nghĩa là?",
      options: ["Tường lửa làm mất gói", "Không có chương trình nào nghe ở cổng đó", "Sai mật khẩu"],
      answerIndex: 1,
      explanation: "Timed out mới thường do tường lửa hoặc mạng đứt.",
    },
    {
      id: "q-net-10",
      prompt: "Phần nào của URL KHÔNG được gửi lên server?",
      options: ["Đường dẫn", "Chuỗi truy vấn", "Fragment sau dấu `#`"],
      answerIndex: 2,
      explanation: "Fragment chỉ trình duyệt dùng.",
    },
    {
      id: "q-net-11",
      prompt: "Vì sao kiểm tra dữ liệu ở trình duyệt chưa đủ?",
      options: ["Trình duyệt không chạy JavaScript", "Người dùng có thể bỏ qua hoặc sửa mã ở client", "Vì HTTP không có body"],
      answerIndex: 1,
      explanation: "Server là nơi bắt buộc kiểm tra lại.",
    },
    {
      id: "q-net-12",
      prompt: "Tải 200 file rất nhỏ chậm chủ yếu vì?",
      options: ["Độ trễ của từng yêu cầu", "Băng thông quá thấp", "Màn hình nhỏ"],
      answerIndex: 0,
      explanation: "Gộp yêu cầu và dùng lại kết nối giúp ích nhiều hơn.",
    },
    {
      id: "q-net-13",
      prompt: "Phương thức nào không nên dùng để xoá dữ liệu?",
      options: ["DELETE", "POST", "GET"],
      answerIndex: 2,
      explanation: "GET được xem là an toàn nên có thể bị gọi tự do.",
    },
    {
      id: "q-net-14",
      prompt: "Phương thức nào idempotent?",
      options: ["PUT", "POST", "Cả hai đều idempotent"],
      answerIndex: 0,
      explanation: "Gọi PUT nhiều lần cho cùng trạng thái; POST có thể tạo thêm bản ghi.",
    },
    {
      id: "q-net-15",
      prompt: "Mã nào đúng cho tạo tài nguyên thành công?",
      options: ["204 No Content", "201 Created", "301 Moved"],
      answerIndex: 1,
      explanation: "204 là thành công không có nội dung trả về.",
    },
    {
      id: "q-net-16",
      prompt: "Người dùng đã đăng nhập nhưng không có quyền xem trang quản trị. Trả mã nào?",
      options: ["401", "404 luôn luôn", "403"],
      answerIndex: 2,
      explanation: "401 dành cho chưa xác thực; 403 là đã biết bạn nhưng không cho phép.",
    },
    {
      id: "q-net-17",
      prompt: "Mã nào cho biết bạn gửi quá nhiều yêu cầu?",
      options: ["418", "429", "502"],
      answerIndex: 1,
      explanation: "Thường kèm header `Retry-After`.",
    },
    {
      id: "q-net-18",
      prompt: "`fetch` gặp mã 404. Promise sẽ?",
      options: ["Vẫn thành công, cần kiểm tra `res.ok`", "Bị từ chối tự động", "Treo mãi"],
      answerIndex: 0,
      explanation: "Chỉ lỗi mạng mới làm Promise bị từ chối.",
    },
    {
      id: "q-net-19",
      prompt: "Cookie phiên đăng nhập nên có thuộc tính nào?",
      options: ["Chỉ `Path`", "Không cần thuộc tính nào", "`HttpOnly`, `Secure`, `SameSite`"],
      answerIndex: 2,
      explanation: "Chúng chống đánh cắp qua XSS, nghe lén và CSRF.",
    },
    {
      id: "q-net-20",
      prompt: "`Cache-Control: no-store` nghĩa là?",
      options: ["Không được lưu ở bất kỳ đâu", "Lưu nhưng phải hỏi lại server", "Lưu mãi mãi"],
      answerIndex: 0,
      explanation: "`no-cache` mới là lưu nhưng hỏi lại.",
    },
    {
      id: "q-net-21",
      prompt: "File JS có chuỗi băm trong tên nên đặt cache thế nào?",
      options: ["Không bao giờ cache", "Rất lâu, ví dụ một năm", "Vài giây"],
      answerIndex: 1,
      explanation: "Nội dung đổi thì tên đổi nên không dính file cũ.",
    },
    {
      id: "q-net-22",
      prompt: "Gặp lỗi CORS, cách sửa đúng là?",
      options: ["Thêm header vào lời gọi `fetch` ở client", "Tắt same-origin policy của trình duyệt người dùng", "Cấu hình header cho phép nguồn gốc ở server API"],
      answerIndex: 2,
      explanation: "Cho phép hay không là quyết định của server.",
    },
    {
      id: "q-net-23",
      prompt: "Token nhạy cảm nên lưu ở đâu để giảm rủi ro XSS?",
      options: ["`localStorage`", "Cookie `HttpOnly`", "Biến toàn cục trên `window`"],
      answerIndex: 1,
      explanation: "JavaScript không đọc được cookie `HttpOnly`.",
    },
    {
      id: "q-net-24",
      prompt: "TLS kết hợp hai kiểu mã hoá để làm gì?",
      options: ["Bất đối xứng để thoả thuận khoá, đối xứng để mã hoá dữ liệu", "Chỉ dùng bất đối xứng cho mọi thứ", "Chỉ dùng đối xứng với khoá cố định"],
      answerIndex: 0,
      explanation: "Đối xứng nhanh nhưng cần trao khoá an toàn; bất đối xứng giải bài toán đó.",
    },
    {
      id: "q-net-25",
      prompt: "Chứng chỉ số dùng để chứng minh điều gì?",
      options: ["Trang web không có lỗi bảo mật", "Máy chủ luôn ở Việt Nam", "Khoá công khai này thuộc về tên miền đó"],
      answerIndex: 2,
      explanation: "CA ký xác nhận quan hệ giữa tên miền và khoá.",
    },
    {
      id: "q-net-26",
      prompt: "Trang có ổ khoá HTTPS hợp lệ thì chắc chắn?",
      options: ["Đường truyền được mã hoá, nhưng chưa chắc trang đáng tin", "Trang không phải lừa đảo", "Ứng dụng không có lỗ hổng"],
      answerIndex: 0,
      explanation: "Kẻ lừa đảo cũng lấy được chứng chỉ cho tên miền của họ.",
    },
    {
      id: "q-net-27",
      prompt: "Mixed content là gì?",
      options: ["Trang vừa có ảnh vừa có video", "Trang HTTPS tải tài nguyên qua HTTP", "Hai chứng chỉ trên một trang"],
      answerIndex: 1,
      explanation: "Trình duyệt chặn hoặc cảnh báo vì tài nguyên đó không an toàn.",
    },
    {
      id: "q-net-28",
      prompt: "Đặt `rejectUnauthorized: false` để cho qua lỗi chứng chỉ khi phát triển rồi để nguyên khi chạy thật gây hại gì?",
      options: ["Trang chạy chậm hơn", "Không có hại gì", "Mất bảo đảm xác thực máy chủ, dễ bị tấn công xen giữa"],
      answerIndex: 2,
      explanation: "Cần sửa chứng chỉ chứ không tắt kiểm tra.",
    },
  ],
  exercises: [
    {
      id: "phan-loai-status",
      title: "Phân loại mã trạng thái HTTP",
      prompt:
        "Viết hàm `phanLoaiStatus(ma)` nhận mã trạng thái HTTP (số) và trả về một trong các chuỗi: `\"thong-tin\"` (100 đến 199), `\"thanh-cong\"` (200 đến 299), `\"chuyen-huong\"` (300 đến 399), `\"loi-client\"` (400 đến 499), `\"loi-server\"` (500 đến 599). Mã ngoài khoảng 100 đến 599 hoặc không phải số nguyên thì trả về `\"khong-hop-le\"`.",
      starter: "function phanLoaiStatus(ma) {\n  // viết code ở đây\n}\n",
      tests: `
test("200 thành công", () => assert(phanLoaiStatus(200) === "thanh-cong", "Nhận " + phanLoaiStatus(200)));
test("201 và 299", () => assert(phanLoaiStatus(201) === "thanh-cong" && phanLoaiStatus(299) === "thanh-cong"));
test("301 chuyển hướng", () => assert(phanLoaiStatus(301) === "chuyen-huong"));
test("404 lỗi client", () => assert(phanLoaiStatus(404) === "loi-client"));
test("503 lỗi server", () => assert(phanLoaiStatus(503) === "loi-server"));
test("101 thông tin", () => assert(phanLoaiStatus(101) === "thong-tin"));
test("ngoài khoảng", () => assert(phanLoaiStatus(99) === "khong-hop-le" && phanLoaiStatus(600) === "khong-hop-le"));
test("không phải số nguyên", () => assert(phanLoaiStatus(200.5) === "khong-hop-le" && phanLoaiStatus("200") === "khong-hop-le"));
`,
      hint: "Kiểm tra `Number.isInteger(ma)` trước, rồi dùng `Math.floor(ma / 100)` để lấy chữ số đầu.",
    },
    {
      id: "phan-tich-query",
      title: "Phân tích query string",
      prompt:
        "Viết hàm `phanTichQuery(chuoi)` nhận chuỗi truy vấn như `\"?q=react&trang=2\"` (dấu `?` ở đầu có thể có hoặc không) và trả về đối tượng `{ q: \"react\", trang: \"2\" }`. Giá trị đều là chuỗi. Khoá không có dấu `=` thì giá trị là chuỗi rỗng. Giải mã phần trăm bằng `decodeURIComponent` và coi `+` là dấu cách. Chuỗi rỗng trả về `{}`. Nếu khoá xuất hiện nhiều lần, lấy giá trị cuối.",
      starter: "function phanTichQuery(chuoi) {\n  // viết code ở đây\n}\n",
      tests: `
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
test("cơ bản", () => assert(eq(phanTichQuery("?q=react&trang=2"), { q: "react", trang: "2" }), "Nhận " + JSON.stringify(phanTichQuery("?q=react&trang=2"))));
test("không có dấu ? ở đầu", () => assert(eq(phanTichQuery("a=1&b=2"), { a: "1", b: "2" })));
test("chuỗi rỗng", () => assert(eq(phanTichQuery(""), {}) && eq(phanTichQuery("?"), {})));
test("khoá không có giá trị", () => assert(eq(phanTichQuery("?debug&x=1"), { debug: "", x: "1" })));
test("giải mã phần trăm và dấu cộng", () => assert(phanTichQuery("?ten=Nguy%E1%BB%85n+An").ten === "Nguyễn An", "Nhận " + phanTichQuery("?ten=Nguy%E1%BB%85n+An").ten));
test("khoá lặp lấy giá trị cuối", () => assert(phanTichQuery("?a=1&a=2").a === "2"));
test("giá trị chứa dấu bằng", () => assert(phanTichQuery("?token=abc=").token === "abc="));
`,
      hint: "Bỏ `?` đầu, `split(\"&\")`, bỏ phần tử rỗng. Tách mỗi cặp ở dấu `=` **đầu tiên** (dùng `indexOf`), thay `+` bằng dấu cách rồi `decodeURIComponent`.",
    },
  ],
};
