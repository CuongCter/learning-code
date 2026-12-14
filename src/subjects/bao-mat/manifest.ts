import type { SubjectManifest } from "@/core/types";

export const baoMat: SubjectManifest = {
  id: "bao-mat",
  title: "Bảo mật ứng dụng",
  description: "Những lỗi phổ biến nhất (OWASP Top 10) và cách tránh khi viết code.",
  icon: "BM",
  color: "#991b1b",
  kind: "foundation",
  level: 2,
  usedFor: ["Bảo mật", "Backend", "Frontend"],
  prerequisites: ["mang-http"],
  supports: ["lesson", "flashcard", "quiz", "exercise"],
  roadmap: [
    {
      id: "ma-hoa-danh-tinh",
      title: "Mã hoá và danh tính",
      lessonIds: ["bam-ma-hoa", "mat-khau-phien", "oauth-jwt"],
    },
    {
      id: "loi-thuong-gap",
      title: "Lỗi thường gặp",
      lessonIds: ["sql-injection", "xss-csrf", "bi-mat-phu-thuoc"],
    },
  ],
  lessons: [
    { id: "bam-ma-hoa", title: "Băm và mã hoá", slug: "bam-ma-hoa", minutes: 16 },
    { id: "mat-khau-phien", title: "Mật khẩu và phiên đăng nhập", slug: "mat-khau-phien", minutes: 17 },
    { id: "oauth-jwt", title: "OAuth, JWT và phân quyền", slug: "oauth-jwt", minutes: 17 },
    { id: "sql-injection", title: "SQL injection và họ injection", slug: "sql-injection", minutes: 16 },
    { id: "xss-csrf", title: "XSS và CSRF", slug: "xss-csrf", minutes: 18 },
    { id: "bi-mat-phu-thuoc", title: "Bí mật và phụ thuộc", slug: "bi-mat-phu-thuoc", minutes: 16 },
  ],
  cards: [
    {
      id: "bm-triad",
      front: "Ba mục tiêu của bảo mật thông tin?",
      back: "Bí mật (chỉ người được phép đọc), toàn vẹn (không bị sửa lén) và sẵn sàng (dùng được khi cần).",
    },
    {
      id: "bm-hash-enc",
      front: "Băm khác mã hoá thế nào?",
      back: "Băm là một chiều, không đảo ngược; mã hoá là hai chiều, có khoá thì giải mã được.",
    },
    {
      id: "bm-base64",
      front: "Base64 có phải mã hoá không?",
      back: "Không: ai cũng giải được không cần khoá; nó chỉ là cách biểu diễn dữ liệu bằng chữ.",
    },
    {
      id: "bm-hash-props",
      front: "Bốn tính chất của hàm băm tốt?",
      back: "Xác định, một chiều, thác đổ (đổi một ký tự thì đầu ra khác hẳn) và chống va chạm.",
    },
    {
      id: "bm-md5",
      front: "Có nên dùng MD5 hoặc SHA-1 cho bảo mật?",
      back: "Không, đã bị phá (tìm được va chạm); dùng SHA-256 hoặc SHA-3.",
    },
    {
      id: "bm-symmetric",
      front: "Mã hoá đối xứng và nhược điểm?",
      back: "Một khoá chung, nhanh (AES-GCM) nhưng hai bên phải có cùng khoá và chuyển khoá an toàn là bài toán khó.",
    },
    {
      id: "bm-asymmetric",
      front: "Mã hoá bất đối xứng dùng khoá thế nào?",
      back: "Cặp khoá công khai và riêng: mã hoá bằng khoá công khai, chỉ khoá riêng giải được; ký bằng khoá riêng, ai cũng xác minh bằng khoá công khai.",
    },
    {
      id: "bm-random",
      front: "Vì sao không dùng `Math.random()` tạo token?",
      back: "Có thể dự đoán; dùng `crypto.getRandomValues` hoặc `crypto.randomUUID`.",
    },
    {
      id: "bm-nocrypto",
      front: "Có nên tự phát minh thuật toán mật mã?",
      back: "Không: dùng thuật toán chuẩn qua thư viện đã được kiểm chứng với cấu hình mặc định an toàn.",
    },
    {
      id: "bm-states",
      front: "Ba trạng thái dữ liệu cần bảo vệ?",
      back: "Đang truyền (HTTPS), đang lưu (mã hoá ổ đĩa, cơ sở dữ liệu) và đang dùng (hạn chế quyền, không ghi log).",
    },
    {
      id: "bm-pw-store",
      front: "Lưu mật khẩu đúng cách thế nào?",
      back: "Giá trị băm chậm có muối riêng bằng Argon2id, scrypt hoặc bcrypt; không lưu nguyên văn.",
    },
    {
      id: "bm-salt",
      front: "Muối (salt) trong băm mật khẩu để làm gì?",
      back: "Chuỗi ngẫu nhiên riêng mỗi người, khiến cùng mật khẩu cho băm khác nhau và vô hiệu bảng băm dựng sẵn.",
    },
    {
      id: "bm-slow",
      front: "Vì sao băm mật khẩu phải chậm?",
      back: "Để kẻ có danh sách băm không thể thử hàng tỷ mật khẩu mỗi giây như với SHA-256.",
    },
    {
      id: "bm-timing",
      front: "Vì sao dùng `timingSafeEqual` để so sánh băm?",
      back: "So sánh thời gian không đổi, không để lộ thông tin qua độ lâu của phép so sánh.",
    },
    {
      id: "bm-policy",
      front: "Chính sách mật khẩu hiện đại?",
      back: "Ưu tiên độ dài, chặn mật khẩu đã lộ, không bắt đổi định kỳ, cho phép dán, khuyến khích trình quản lý mật khẩu.",
    },
    {
      id: "bm-mfa",
      front: "Mức an toàn các yếu tố MFA?",
      back: "SMS yếu nhất, tiếp đến mã TOTP, mạnh nhất là khoá bảo mật phần cứng và passkey (chống lừa đảo).",
    },
    {
      id: "bm-fixation",
      front: "Session fixation là gì và chống ra sao?",
      back: "Kẻ tấn công cài sẵn mã phiên cho nạn nhân; chống bằng cách tạo mã phiên mới sau khi đăng nhập.",
    },
    {
      id: "bm-generic-error",
      front: "Vì sao thông báo đăng nhập sai nên chung chung?",
      back: "Để không tiết lộ email nào tồn tại; trang quên mật khẩu cũng luôn trả lời giống nhau.",
    },
    {
      id: "bm-reset",
      front: "Token đặt lại mật khẩu cần điều kiện gì?",
      back: "Ngẫu nhiên mật mã học, lưu băm, hết hạn ngắn, dùng một lần; đổi xong huỷ phiên cũ và gửi email thông báo.",
    },
    {
      id: "bm-oauth-oidc",
      front: "OAuth 2.0 khác OpenID Connect thế nào?",
      back: "OAuth 2.0 là uỷ quyền (access token); OIDC thêm xác thực danh tính bằng ID token.",
    },
    {
      id: "bm-pkce",
      front: "PKCE và `state` chống điều gì?",
      back: "PKCE chống kẻ chặn được mã uỷ quyền đổi lấy token; `state` chống CSRF trên luồng đăng nhập.",
    },
    {
      id: "bm-redirect",
      front: "Vì sao `redirect_uri` phải đăng ký và khớp chính xác?",
      back: "Nếu cho địa chỉ tuỳ ý, kẻ tấn công lái mã uỷ quyền về trang của hắn.",
    },
    {
      id: "bm-jwt-verify",
      front: "Server cần kiểm tra gì ở JWT?",
      back: "Chữ ký, hạn `exp`, bên cấp `iss`, đối tượng `aud`, và chỉ chấp nhận danh sách thuật toán định sẵn.",
    },
    {
      id: "bm-jwt-none",
      front: "Lỗi thuật toán `none` của JWT là gì?",
      back: "Thư viện cũ chấp nhận token không chữ ký nên kẻ tấn công tự tạo token tuỳ ý; luôn chỉ định thuật toán cho phép.",
    },
    {
      id: "bm-idor",
      front: "IDOR là gì?",
      back: "Thiếu kiểm tra đối tượng có thuộc người gọi không, nên đổi id trong URL xem được dữ liệu người khác.",
    },
    {
      id: "bm-deny",
      front: "Nguyên tắc từ chối mặc định?",
      back: "Ai chưa được cấp quyền rõ ràng thì không được làm; kiểm tra quyền ở server cho từng thao tác.",
    },
    {
      id: "bm-injection",
      front: "Injection xảy ra khi nào?",
      back: "Khi dữ liệu người dùng bị ghép vào câu lệnh và được hệ thống hiểu thành mã.",
    },
    {
      id: "bm-param",
      front: "Phòng thủ chính chống SQL injection?",
      back: "Truy vấn tham số hoá: gửi câu lệnh và giá trị riêng; tuyệt đối không nối chuỗi.",
    },
    {
      id: "bm-allowlist",
      front: "Tên cột và hướng sắp xếp động xử lý thế nào?",
      back: "Không dùng placeholder được nên kiểm tra qua danh sách trắng giá trị cho phép.",
    },
    {
      id: "bm-least-db",
      front: "Tài khoản cơ sở dữ liệu của ứng dụng nên có quyền gì?",
      back: "Tối thiểu: chỉ các quyền cần trên bảng cần, không quản trị, không `DROP`.",
    },
    {
      id: "bm-cmd-inj",
      front: "Chống injection lệnh hệ điều hành?",
      back: "Dùng `execFile` với mảng đối số (không qua shell) và không dựng chuỗi lệnh từ đầu vào.",
    },
    {
      id: "bm-xss",
      front: "XSS là gì?",
      back: "Mã của kẻ tấn công chạy trong trang của bạn với đầy đủ quyền của trang, do dữ liệu không đáng tin được chèn mà không xử lý.",
    },
    {
      id: "bm-xss-types",
      front: "Ba loại XSS?",
      back: "Reflected (phản xạ từ URL), stored (lưu trong cơ sở dữ liệu, nguy hiểm nhất) và DOM-based.",
    },
    {
      id: "bm-xss-defense",
      front: "Phòng thủ XSS gồm những gì?",
      back: "Mã hoá đầu ra, `textContent`, framework tự escape, làm sạch HTML bằng DOMPurify, CSP và cookie HttpOnly.",
    },
    {
      id: "bm-danger-html",
      front: "Những API nguy hiểm trong frontend?",
      back: "`innerHTML`, `dangerouslySetInnerHTML`, `v-html` và `href` hoặc `src` nhận URL từ người dùng.",
    },
    {
      id: "bm-csp",
      front: "CSP làm gì?",
      back: "Header bảo trình duyệt chỉ chạy mã từ nguồn cho phép, làm XSS khó khai thác ngay cả khi lọt.",
    },
    {
      id: "bm-csrf",
      front: "CSRF là gì?",
      back: "Trình duyệt tự gửi cookie kèm yêu cầu từ trang khác nên kẻ tấn công khiến người dùng gửi yêu cầu họ không định gửi.",
    },
    {
      id: "bm-csrf-defense",
      front: "Phòng thủ CSRF?",
      back: "Cookie `SameSite`, token CSRF, kiểm tra `Origin` và không dùng GET để đổi dữ liệu.",
    },
    {
      id: "bm-secret-git",
      front: "Vì sao xoá bí mật khỏi commit sau là chưa đủ?",
      back: "Lịch sử Git vĩnh viễn và bot quét khoá trong vài phút; phải thu hồi và xoay khoá ngay.",
    },
    {
      id: "bm-secret-front",
      front: "Bí mật có được nằm trong biến `NEXT_PUBLIC_` không?",
      back: "Không: mọi thứ gửi tới trình duyệt đều công khai.",
    },
    {
      id: "bm-supply",
      front: "Rủi ro chuỗi cung ứng phần mềm?",
      back: "Thư viện có lỗ hổng, gói độc hại (typosquatting), nhầm phụ thuộc nội bộ, script cài đặt chạy mã tuỳ ý.",
    },
    {
      id: "bm-npm",
      front: "Thực hành tốt khi quản lý phụ thuộc npm?",
      back: "Commit lock file, dùng `npm ci`, chạy `npm audit` trong CI, bật Dependabot, giảm số gói và kiểm tra gói trước khi thêm.",
    },
  ],
  quizzes: [
    {
      id: "q-bm-1",
      prompt: "Chuỗi `bWF0LWtoYXU=` (base64) cho thấy điều gì?",
      options: ["Dữ liệu đã được bảo mật", "Đã băm một chiều", "Base64 không phải mã hoá, ai cũng giải được"],
      answerIndex: 2,
      explanation: "Không cần khoá nào để giải base64.",
    },
    {
      id: "q-bm-2",
      prompt: "Dùng gì để kiểm tra file tải về không bị sửa?",
      options: ["So khớp giá trị băm SHA-256", "Mã hoá base64", "Đổi đuôi file"],
      answerIndex: 0,
      explanation: "Hàm băm cho dấu vân tay nội dung.",
    },
    {
      id: "q-bm-3",
      prompt: "Thuật toán nào KHÔNG nên dùng cho mục đích bảo mật?",
      options: ["SHA-256", "MD5", "SHA-3"],
      answerIndex: 1,
      explanation: "MD5 và SHA-1 đã bị tìm ra va chạm.",
    },
    {
      id: "q-bm-4",
      prompt: "Tạo token đặt lại mật khẩu, nên dùng?",
      options: ["`Math.random()`", "Thời gian hiện tại", "`crypto.getRandomValues`"],
      answerIndex: 2,
      explanation: "Chỉ nguồn ngẫu nhiên mật mã học mới không đoán được.",
    },
    {
      id: "q-bm-5",
      prompt: "AES-GCM cần `iv` thế nào?",
      options: ["Cố định cho đơn giản", "Ngẫu nhiên và không dùng lại với cùng khoá", "Bằng với khoá"],
      answerIndex: 1,
      explanation: "Dùng lại iv làm vỡ bảo mật của chế độ này.",
    },
    {
      id: "q-bm-6",
      prompt: "Cách lưu mật khẩu đúng?",
      options: ["Băm chậm có muối riêng bằng Argon2id hoặc bcrypt", "`SHA-256(matKhau)`", "Mã hoá AES rồi lưu khoá cạnh nó"],
      answerIndex: 0,
      explanation: "Băm nhanh cho phép dò hàng tỷ mật khẩu mỗi giây.",
    },
    {
      id: "q-bm-7",
      prompt: "Muối trong băm mật khẩu có cần giữ bí mật không?",
      options: ["Có, như khoá", "Có, mã hoá riêng", "Không, lưu cạnh giá trị băm"],
      answerIndex: 2,
      explanation: "Tác dụng của muối là làm mỗi băm riêng biệt, không phải bí mật.",
    },
    {
      id: "q-bm-8",
      prompt: "Hai người dùng cùng mật khẩu. Nhờ muối điều gì xảy ra?",
      options: ["Giá trị băm của họ khác nhau", "Họ có cùng giá trị băm", "Hệ thống từ chối"],
      answerIndex: 0,
      explanation: "Bảng băm dựng sẵn mất tác dụng.",
    },
    {
      id: "q-bm-9",
      prompt: "Chính sách mật khẩu hiện đại ưu tiên?",
      options: ["Bắt đổi mỗi 30 ngày", "Độ dài và chặn mật khẩu đã lộ", "Bắt có đủ ký hiệu đặc biệt"],
      answerIndex: 1,
      explanation: "Quy tắc phức tạp chỉ khiến người dùng đoán theo mẫu.",
    },
    {
      id: "q-bm-10",
      prompt: "Yếu tố MFA mạnh và chống lừa đảo nhất?",
      options: ["Mã SMS", "Câu hỏi bảo mật", "Passkey hoặc khoá bảo mật"],
      answerIndex: 2,
      explanation: "Gắn với tên miền thật nên trang giả không lấy được.",
    },
    {
      id: "q-bm-11",
      prompt: "Thông báo đăng nhập sai nên là?",
      options: ["Email không tồn tại", "Email hoặc mật khẩu không đúng", "Mật khẩu sai, hãy thử lại"],
      answerIndex: 1,
      explanation: "Không để lộ email nào có trong hệ thống.",
    },
    {
      id: "q-bm-12",
      prompt: "Sau khi đăng nhập thành công nên?",
      options: ["Tạo mã phiên mới", "Giữ nguyên mã phiên cũ", "Đặt mã phiên trong URL"],
      answerIndex: 0,
      explanation: "Chống session fixation.",
    },
    {
      id: "q-bm-13",
      prompt: "Trong luồng OAuth, `state` dùng để?",
      options: ["Mã hoá token", "Đặt thời hạn token", "Chống CSRF trên luồng đăng nhập"],
      answerIndex: 2,
      explanation: "App kiểm tra `state` khi quay về phải khớp giá trị đã tạo.",
    },
    {
      id: "q-bm-14",
      prompt: "PKCE bảo vệ khỏi?",
      options: ["Kẻ chặn được mã uỷ quyền", "XSS", "Tấn công dò mật khẩu"],
      answerIndex: 0,
      explanation: "Hắn không có `code_verifier` nên không đổi được token.",
    },
    {
      id: "q-bm-15",
      prompt: "Server nhận JWT, cần làm gì trước tiên?",
      options: ["Giải mã payload rồi tin", "Kiểm tra chữ ký và hạn", "Đọc quyền trong payload"],
      answerIndex: 1,
      explanation: "Chỉ giải mã mà không kiểm tra chữ ký thì ai cũng giả mạo được.",
    },
    {
      id: "q-bm-16",
      prompt: "Frontend đọc `vaiTro: admin` trong JWT để hiện menu. Điều này?",
      options: ["Đủ để bảo mật", "Bắt buộc phải bỏ", "Chỉ để tiện hiển thị, server phải kiểm tra quyền"],
      answerIndex: 2,
      explanation: "Người dùng sửa được giao diện nên không thể tin.",
    },
    {
      id: "q-bm-17",
      prompt: "Người dùng đổi `/don-hang/12` thành `/don-hang/13` xem được đơn của người khác. Lỗi gì?",
      options: ["XSS", "IDOR (kiểm soát truy cập hỏng)", "CSRF"],
      answerIndex: 1,
      explanation: "Thiếu kiểm tra đối tượng thuộc về người gọi.",
    },
    {
      id: "q-bm-18",
      prompt: "Câu truy vấn nào an toàn?",
      options: ["`db.query('SELECT * FROM u WHERE id = $1', [id])`", "`db.query('... WHERE id = ' + id)`", "`db.query(`... WHERE id = ${id}`)`"],
      answerIndex: 0,
      explanation: "Truy vấn tham số hoá tách mã khỏi dữ liệu.",
    },
    {
      id: "q-bm-19",
      prompt: "Cần sắp xếp theo cột do người dùng chọn. Làm gì?",
      options: ["Nối thẳng chuỗi cột", "Dùng placeholder cho tên cột", "Kiểm tra cột trong danh sách trắng"],
      answerIndex: 2,
      explanation: "Placeholder không thay được tên cột.",
    },
    {
      id: "q-bm-20",
      prompt: "Tài khoản cơ sở dữ liệu của ứng dụng nên có quyền gì?",
      options: ["Tối thiểu cần thiết trên các bảng cần", "Toàn quyền quản trị", "Quyền `DROP` để dọn dẹp"],
      answerIndex: 0,
      explanation: "Giảm thiệt hại nếu có lỗ hổng.",
    },
    {
      id: "q-bm-21",
      prompt: "Chạy lệnh ngoài từ Node an toàn hơn bằng?",
      options: ["`exec` với chuỗi ghép", "`execFile` với mảng đối số", "`eval`"],
      answerIndex: 1,
      explanation: "Không qua shell nên không bị tiêm lệnh.",
    },
    {
      id: "q-bm-22",
      prompt: "Đoạn nào dễ bị XSS nhất?",
      options: ["`el.textContent = tuKhoa`", "`<p>{tuKhoa}</p>` trong React", "`el.innerHTML = tuKhoa`"],
      answerIndex: 2,
      explanation: "`textContent` và React escape dữ liệu.",
    },
    {
      id: "q-bm-23",
      prompt: "Cần hiển thị HTML do người dùng soạn. Làm gì?",
      options: ["Tự viết regex lọc `<script>`", "Làm sạch bằng DOMPurify", "Dùng `innerHTML` trực tiếp"],
      answerIndex: 1,
      explanation: "Bộ lọc tự viết luôn có cách lách.",
    },
    {
      id: "q-bm-24",
      prompt: "`<a href={url}>` với `url` do người dùng nhập có thể bị lợi dụng thế nào?",
      options: ["Dùng `javascript:` để chạy mã", "Không có rủi ro", "Chỉ đổi màu liên kết"],
      answerIndex: 0,
      explanation: "Chỉ cho phép giao thức http, https, mailto.",
    },
    {
      id: "q-bm-25",
      prompt: "CSP có tác dụng gì?",
      options: ["Mã hoá mật khẩu", "Tăng tốc tải trang", "Giới hạn nguồn mã được chạy, giảm hậu quả XSS"],
      answerIndex: 2,
      explanation: "Tránh `unsafe-inline` cho script.",
    },
    {
      id: "q-bm-26",
      prompt: "Cookie phiên có `HttpOnly` giúp gì?",
      options: ["JavaScript (kể cả mã XSS) không đọc được cookie", "Chống mọi CSRF", "Tự đổi mã phiên"],
      answerIndex: 0,
      explanation: "Chống đánh cắp phiên qua XSS.",
    },
    {
      id: "q-bm-27",
      prompt: "`SameSite=Lax` giúp chống?",
      options: ["XSS", "CSRF", "SQL injection"],
      answerIndex: 1,
      explanation: "Trình duyệt không gửi cookie trong yêu cầu chéo trang.",
    },
    {
      id: "q-bm-28",
      prompt: "Lỡ commit khoá API lên GitHub. Việc đầu tiên?",
      options: ["Xoá file ở commit mới", "Đổi tên kho", "Thu hồi và xoay khoá ở nhà cung cấp"],
      answerIndex: 2,
      explanation: "Chỉ xoay khoá mới vô hiệu hoá bí mật đã lộ.",
    },
    {
      id: "q-bm-29",
      prompt: "Gói thư viện có tên gần giống gói nổi tiếng là dấu hiệu của?",
      options: ["Phiên bản mới", "Typosquatting", "Gói tối ưu"],
      answerIndex: 1,
      explanation: "Kiểm tra kỹ tên gói và người duy trì trước khi cài.",
    },
    {
      id: "q-bm-30",
      prompt: "CI nên cài thư viện bằng lệnh nào để đúng phiên bản đã kiểm duyệt?",
      options: ["`npm ci`", "`npm install --force`", "`npm update`"],
      answerIndex: 0,
      explanation: "`npm ci` cài đúng theo lock file.",
    },
  ],
  exercises: [
    {
      id: "escape-html",
      title: "Escape HTML chống XSS",
      prompt:
        "Viết hàm `escapeHtml(s)` đổi năm ký tự đặc biệt của HTML thành thực thể: `&` thành `&amp;`, `<` thành `&lt;`, `>` thành `&gt;`, dấu nháy kép `\"` thành `&quot;`, dấu nháy đơn `'` thành `&#39;`. Phải xử lý `&` **trước hoặc cùng lúc** để không escape hai lần. Đầu vào không phải chuỗi thì chuyển thành chuỗi trước (`null` và `undefined` trả về chuỗi rỗng).",
      starter: "function escapeHtml(s) {\n  // viết code ở đây\n}\n",
      tests: `
test("thẻ script", () => assert(escapeHtml("<script>alert(1)</script>") === "&lt;script&gt;alert(1)&lt;/script&gt;", "Nhận " + escapeHtml("<script>alert(1)</script>")));
test("không escape hai lần dấu &", () => assert(escapeHtml("a & b") === "a &amp; b" && escapeHtml("&lt;") === "&amp;lt;"));
test("nháy kép và nháy đơn", () => assert(escapeHtml("\\"x\\" 'y'") === "&quot;x&quot; &#39;y&#39;", "Nhận " + escapeHtml("\\"x\\" 'y'")));
test("thuộc tính onerror", () => assert(escapeHtml("<img src=x onerror=\\"a()\\">") === "&lt;img src=x onerror=&quot;a()&quot;&gt;"));
test("chuỗi an toàn giữ nguyên", () => assert(escapeHtml("Xin chào 123") === "Xin chào 123"));
test("null và undefined thành rỗng", () => assert(escapeHtml(null) === "" && escapeHtml(undefined) === ""));
test("số thành chuỗi", () => assert(escapeHtml(42) === "42"));
`,
      hint: "Dùng `String(s)` rồi chuỗi `replace` với biểu thức `/[&<>\"']/g` và một bảng ánh xạ ký tự sang thực thể; một lượt thay thế duy nhất nên không bao giờ escape hai lần.",
    },
    {
      id: "danh-gia-mat-khau",
      title: "Đánh giá độ mạnh mật khẩu",
      prompt:
        "Viết hàm `danhGiaMatKhau(mk)` trả về `\"yeu\"`, `\"trung-binh\"` hoặc `\"manh\"`. **Yếu** nếu: dài dưới 8 ký tự, hoặc nằm trong danh sách phổ biến `12345678`, `password`, `matkhau123`, `qwertyui` (không phân biệt hoa thường), hoặc chỉ gồm một ký tự lặp lại. **Mạnh** nếu (không yếu và) dài từ 16 ký tự trở lên, hoặc dài từ 12 ký tự trở lên với ít nhất 3 trong 4 nhóm ký tự (chữ thường, chữ HOA, chữ số, ký hiệu khác). Còn lại là **trung bình**. Theo hướng dẫn hiện đại, độ dài được ưu tiên hơn độ phức tạp.",
      starter: "function danhGiaMatKhau(mk) {\n  // viết code ở đây\n}\n",
      tests: `
test("quá ngắn là yếu", () => assert(danhGiaMatKhau("Ab1!") === "yeu"));
test("mật khẩu phổ biến là yếu", () => assert(danhGiaMatKhau("PassWord") === "yeu" && danhGiaMatKhau("12345678") === "yeu" && danhGiaMatKhau("MatKhau123") === "yeu"));
test("một ký tự lặp lại là yếu", () => assert(danhGiaMatKhau("aaaaaaaaaaaa") === "yeu"));
test("8 ký tự thường là trung bình", () => assert(danhGiaMatKhau("conmeo12") === "trung-binh", "Nhận " + danhGiaMatKhau("conmeo12")));
test("12 ký tự nhưng chỉ 2 nhóm là trung bình", () => assert(danhGiaMatKhau("conmeoxinhxan1") === "trung-binh", "Nhận " + danhGiaMatKhau("conmeoxinhxan1")));
test("12 ký tự và 3 nhóm là mạnh", () => assert(danhGiaMatKhau("Conmeo1xinhx") === "manh", "Nhận " + danhGiaMatKhau("Conmeo1xinhx")));
test("16 ký tự chữ thường là mạnh", () => assert(danhGiaMatKhau("conmeoxinhxanhai") === "manh"));
test("cụm từ dài là mạnh", () => assert(danhGiaMatKhau("ngay mai troi se nang dep") === "manh"));
`,
      hint: "Đếm nhóm bằng bốn phép thử regex (`/[a-z]/`, `/[A-Z]/`, `/\\d/`, `/[^a-zA-Z0-9]/`). Kiểm tra yếu trước, rồi mạnh, còn lại trung bình. Ký tự lặp: `new Set(mk).size === 1`.",
    },
  ],
};
