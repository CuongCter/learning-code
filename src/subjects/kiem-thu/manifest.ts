import type { SubjectManifest } from "@/core/types";

export const kiemThu: SubjectManifest = {
  id: "kiem-thu",
  title: "Kiểm thử phần mềm",
  description: "Viết test để sửa code mà không sợ hỏng: unit, integration và end-to-end.",
  icon: "KT",
  color: "#0f766e",
  kind: "foundation",
  level: 2,
  usedFor: ["Mọi lộ trình"],
  prerequisites: [],
  supports: ["lesson", "flashcard", "quiz", "exercise"],
  roadmap: [
    {
      id: "nen-tang",
      title: "Nền tảng",
      lessonIds: ["kim-tu-thap", "unit-test", "mock-stub"],
    },
    {
      id: "mo-rong",
      title: "Mở rộng",
      lessonIds: ["integration-test", "end-to-end", "test-trong-ci"],
    },
  ],
  lessons: [
    { id: "kim-tu-thap", title: "Kim tự tháp kiểm thử", slug: "kim-tu-thap", minutes: 15 },
    { id: "unit-test", title: "Unit test", slug: "unit-test", minutes: 17 },
    { id: "mock-stub", title: "Mock và stub", slug: "mock-stub", minutes: 16 },
    { id: "integration-test", title: "Integration test", slug: "integration-test", minutes: 15 },
    { id: "end-to-end", title: "End-to-end với Playwright", slug: "end-to-end", minutes: 16 },
    { id: "test-trong-ci", title: "Test trong CI", slug: "test-trong-ci", minutes: 14 },
  ],
  cards: [
    {
      id: "kt-why",
      front: "Vì sao phải viết test?",
      back: "Bắt lỗi sớm, cho phép thay đổi an toàn, làm tài liệu sống và buộc thiết kế code dễ kiểm thử.",
    },
    {
      id: "kt-limit",
      front: "Test có chứng minh code không có lỗi không?",
      back: "Không: nó chỉ chứng minh các tình huống bạn nghĩ tới đang chạy đúng.",
    },
    {
      id: "kt-types",
      front: "Ba loại kiểm thử chính?",
      back: "Unit (một hàm), integration (nhiều phần phối hợp), end-to-end (cả ứng dụng như người dùng thật).",
    },
    {
      id: "kt-pyramid",
      front: "Kim tự tháp kiểm thử khuyên điều gì?",
      back: "Nhiều test nhanh ở đáy (unit), ít test chậm ở đỉnh (E2E); kiểm thử ở tầng rẻ nhất vẫn bắt được lỗi.",
    },
    {
      id: "kt-icecream",
      front: "Hình nón kem là phản mẫu nào?",
      back: "Quá nhiều test E2E và thủ công, ít unit test; bộ test chạy hàng giờ và hay đỏ vô cớ.",
    },
    {
      id: "kt-first",
      front: "F.I.R.S.T. của test tốt là gì?",
      back: "Fast, Isolated, Repeatable, Self-validating, Timely.",
    },
    {
      id: "kt-aaa",
      front: "Mẫu Arrange, Act, Assert là gì?",
      back: "Chuẩn bị dữ liệu, thực hiện hành động, rồi khẳng định kết quả.",
    },
    {
      id: "kt-tdd",
      front: "Vòng TDD gồm những bước nào?",
      back: "Đỏ (viết test hỏng), xanh (viết code vừa đủ cho đạt), tái cấu trúc (dọn code, test vẫn xanh).",
    },
    {
      id: "kt-bugtest",
      front: "Khi sửa lỗi nên làm gì với test?",
      back: "Viết test tái hiện lỗi trước (thấy đỏ), sửa cho xanh để lỗi không quay lại.",
    },
    {
      id: "kt-coverage",
      front: "Độ phủ 100% có nghĩa là không có lỗi?",
      back: "Không: test chạy qua dòng code mà không khẳng định gì vẫn được tính; dùng độ phủ để tìm vùng chưa test.",
    },
    {
      id: "kt-tobe",
      front: "Khác nhau giữa `toBe` và `toEqual`?",
      back: "`toBe` so sánh tham chiếu bằng `===`; `toEqual` so sánh sâu theo nội dung đối tượng và mảng.",
    },
    {
      id: "kt-float",
      front: "So sánh số thực trong test thế nào?",
      back: "Dùng `toBeCloseTo`, vì `0.1 + 0.2` không bằng đúng `0.3`.",
    },
    {
      id: "kt-cases",
      front: "Các nhóm trường hợp cần nghĩ tới khi test một hàm?",
      back: "Đường chính, biên, không hợp lệ, đặc biệt, và lỗi đã từng xảy ra.",
    },
    {
      id: "kt-each",
      front: "`it.each` dùng để làm gì?",
      back: "Chạy cùng một test với bảng dữ liệu, gọn và dễ thêm ca mới.",
    },
    {
      id: "kt-await",
      front: "Điều gì xảy ra nếu quên `await` trong test bất đồng bộ?",
      back: "Test kết thúc trước khi khẳng định chạy và xanh một cách giả tạo.",
    },
    {
      id: "kt-beforeeach",
      front: "`beforeEach` dùng khi nào?",
      back: "Dựng trạng thái mới cho mỗi test để chúng độc lập với nhau.",
    },
    {
      id: "kt-behavior",
      front: "Nên test hành vi hay cài đặt bên trong?",
      back: "Hành vi công khai: test không vỡ khi tái cấu trúc mà hành vi không đổi.",
    },
    {
      id: "kt-double",
      front: "Phân biệt stub, mock, spy, fake?",
      back: "Stub trả dữ liệu cố định; mock ghi lại và kiểm tra cuộc gọi; spy bọc hàm thật để theo dõi; fake là bản cài đặt đơn giản chạy được.",
    },
    {
      id: "kt-fake-timer",
      front: "Test hàm phụ thuộc thời gian thế nào?",
      back: "Giả đồng hồ bằng `vi.useFakeTimers` và `vi.advanceTimersByTime` để khỏi chờ thật.",
    },
    {
      id: "kt-msw",
      front: "MSW giúp gì trong test?",
      back: "Chặn request ở tầng mạng và trả phản hồi giả, code ứng dụng vẫn gọi `fetch` thật; dễ giả lỗi 500, 404.",
    },
    {
      id: "kt-di",
      front: "Tiêm phụ thuộc giúp test thế nào?",
      back: "Truyền thứ cần dùng vào như tham số nên dễ thay bằng bản giả mà không phải giả module.",
    },
    {
      id: "kt-overmock",
      front: "Nguy cơ khi lạm dụng mock?",
      back: "Test chỉ kiểm tra các mock gọi nhau như đã viết, xanh mà ứng dụng thật vẫn hỏng, và vỡ khi tái cấu trúc.",
    },
    {
      id: "kt-boundary",
      front: "Nên giả ở đâu?",
      back: "Ở ranh giới hệ thống: mạng, thời gian, số ngẫu nhiên, hệ thống file, dịch vụ ngoài.",
    },
    {
      id: "kt-integration",
      front: "Integration test bắt loại lỗi nào?",
      back: "Lỗi ở chỗ nối: sai tên trường, sai kiểu, truy vấn sai, thứ tự gọi sai.",
    },
    {
      id: "kt-testdata",
      front: "Quản lý dữ liệu thử trong integration test?",
      back: "Mỗi test tự dựng và dọn dữ liệu, dùng factory và cơ sở dữ liệu cùng loại với thật.",
    },
    {
      id: "kt-contract",
      front: "Contract test để làm gì?",
      back: "Ngăn mock của frontend và API thật lệch nhau bằng cách cả hai bên cùng kiểm tra một hợp đồng.",
    },
    {
      id: "kt-e2e-when",
      front: "Nên dùng E2E cho việc gì?",
      back: "Vài luồng sống còn như đăng nhập, thanh toán; không dùng cho mọi trường hợp biên.",
    },
    {
      id: "kt-autowait",
      front: "Playwright tự chờ nghĩa là gì?",
      back: "Trước khi thao tác nó chờ phần tử xuất hiện, hiển thị và ổn định; các `expect` cũng tự thử lại nên không cần `sleep`.",
    },
    {
      id: "kt-selector",
      front: "Nên tìm phần tử thế nào trong E2E?",
      back: "Theo vai trò, nhãn, chữ (`getByRole`, `getByLabel`), tránh bộ chọn CSS dài theo cấu trúc.",
    },
    {
      id: "kt-flaky",
      front: "Test chập chờn (flaky) là gì và xử lý ra sao?",
      back: "Lúc xanh lúc đỏ khi không đổi gì; làm mất niềm tin nên phải sửa gốc (bỏ chờ cố định, độc lập dữ liệu) hoặc cách ly ngay.",
    },
    {
      id: "kt-ci",
      front: "CI làm gì?",
      back: "Tự chạy lint, kiểm tra kiểu, test, build trên mỗi pull request và mỗi lần đẩy lên main, rồi báo kết quả.",
    },
    {
      id: "kt-npmci",
      front: "Vì sao CI dùng `npm ci`?",
      back: "Cài đúng phiên bản theo `package-lock.json`, tái lập được và không đổi file khoá.",
    },
    {
      id: "kt-branchprot",
      front: "Bảo vệ nhánh main để làm gì?",
      back: "Bắt buộc qua PR, kiểm tra trạng thái phải đạt và có người duyệt, để CI đỏ thì không gộp được.",
    },
    {
      id: "kt-ci-red",
      front: "Khi CI đỏ nên làm gì?",
      back: "Đọc log từ lỗi đầu tiên, tái hiện cục bộ, tìm khác biệt môi trường, sửa gốc rễ; không chạy lại cho xanh hay tắt test.",
    },
  ],
  quizzes: [
    {
      id: "q-kt-1",
      prompt: "Kim tự tháp kiểm thử khuyên điều gì?",
      options: ["Chủ yếu E2E", "Chỉ kiểm thử thủ công", "Nhiều unit test, ít E2E"],
      answerIndex: 2,
      explanation: "Unit test nhanh và rẻ nên làm nền; E2E chậm và dễ chập chờn nên để cho luồng sống còn.",
    },
    {
      id: "q-kt-2",
      prompt: "Test tốt phải độc lập nghĩa là gì?",
      options: ["Chạy đúng không phụ thuộc test khác hay thứ tự", "Chạy trên máy riêng", "Chỉ test một dòng code"],
      answerIndex: 0,
      explanation: "Phụ thuộc lẫn nhau khiến lỗi khó định vị.",
    },
    {
      id: "q-kt-3",
      prompt: "Thứ tự các bước trong TDD?",
      options: ["Xanh, đỏ, tái cấu trúc", "Đỏ, xanh, tái cấu trúc", "Tái cấu trúc, đỏ, xanh"],
      answerIndex: 1,
      explanation: "Viết test hỏng trước, rồi code vừa đủ, rồi dọn dẹp.",
    },
    {
      id: "q-kt-4",
      prompt: "Phát hiện lỗi ở production. Việc đầu tiên về test?",
      options: ["Sửa luôn, test sau", "Xoá test cũ", "Viết test tái hiện lỗi rồi mới sửa"],
      answerIndex: 2,
      explanation: "Test đỏ chứng minh bạn đã tái hiện đúng lỗi, và giữ lỗi không quay lại.",
    },
    {
      id: "q-kt-5",
      prompt: "Độ phủ 100% đảm bảo điều gì?",
      options: ["Code không có lỗi", "Mọi dòng code đã được chạy qua, chưa chắc đã được kiểm tra đúng", "Mọi trường hợp biên đã được kiểm"],
      answerIndex: 1,
      explanation: "Test không có khẳng định vẫn tăng độ phủ.",
    },
    {
      id: "q-kt-6",
      prompt: "`expect({a: 1}).toBe({a: 1})` cho kết quả gì?",
      options: ["Thất bại vì khác tham chiếu", "Đạt", "Lỗi cú pháp"],
      answerIndex: 0,
      explanation: "Dùng `toEqual` để so sánh nội dung.",
    },
    {
      id: "q-kt-7",
      prompt: "Cách đúng để so sánh `0.1 + 0.2` với `0.3`?",
      options: ["`toBe(0.3)`", "`toEqual(0.3)` với chuỗi", "`toBeCloseTo(0.3)`"],
      answerIndex: 2,
      explanation: "Số thực nhị phân có sai số nhỏ.",
    },
    {
      id: "q-kt-8",
      prompt: "Kiểm thử hàm chia hai số, trường hợp biên quan trọng nhất là?",
      options: ["Chia cho 0", "Chia hai số dương nhỏ", "Chia 4 cho 2"],
      answerIndex: 0,
      explanation: "Biên và giá trị đặc biệt là nơi lỗi hay ẩn.",
    },
    {
      id: "q-kt-9",
      prompt: "Test async quên `await` sẽ ra sao?",
      options: ["Luôn đỏ", "Có thể xanh dù khẳng định sai", "Tự chờ giúp bạn"],
      answerIndex: 1,
      explanation: "Test kết thúc trước khi khẳng định thực sự chạy.",
    },
    {
      id: "q-kt-10",
      prompt: "`beforeEach` giúp gì?",
      options: ["Chạy test nhanh hơn", "Bỏ qua test lỗi", "Mỗi test bắt đầu từ trạng thái mới"],
      answerIndex: 2,
      explanation: "Giữ test độc lập.",
    },
    {
      id: "q-kt-11",
      prompt: "Test nào ít bị vỡ khi tái cấu trúc nhất?",
      options: ["Kiểm tra từng biến nội bộ", "Kiểm tra hành vi công khai", "Kiểm tra số lần gọi hàm riêng tư"],
      answerIndex: 1,
      explanation: "Hành vi không đổi thì test không đổi.",
    },
    {
      id: "q-kt-12",
      prompt: "Thứ nào là stub?",
      options: ["Hàm giả luôn trả `{ ten: 'Lan' }`", "Hàm theo dõi số lần được gọi", "Cơ sở dữ liệu trong bộ nhớ"],
      answerIndex: 0,
      explanation: "Stub điều khiển dữ liệu đầu vào; mock và spy theo dõi cuộc gọi; fake là bản cài đặt đơn giản.",
    },
    {
      id: "q-kt-13",
      prompt: "Test debounce chờ 300 ms mà không muốn chờ thật. Dùng gì?",
      options: ["`setTimeout` dài hơn", "Bỏ test", "`vi.useFakeTimers` và `advanceTimersByTime`"],
      answerIndex: 2,
      explanation: "Đồng hồ giả cho phép tua thời gian tức thì.",
    },
    {
      id: "q-kt-14",
      prompt: "Ưu điểm chính của MSW so với giả `fetch` bằng tay?",
      options: ["Code ứng dụng vẫn gọi `fetch` thật, dễ giả nhiều phản hồi", "Không cần viết handler", "Chạy trên mọi ngôn ngữ"],
      answerIndex: 0,
      explanation: "Chặn ở tầng mạng nên sát thực tế hơn.",
    },
    {
      id: "q-kt-15",
      prompt: "Mock dấu hiệu nguy hiểm nào?",
      options: ["Test có tên rõ ràng", "Test chỉ kiểm tra các mock gọi nhau", "Test chạy nhanh"],
      answerIndex: 1,
      explanation: "Khi đó test xanh mà hệ thống thật có thể vẫn hỏng.",
    },
    {
      id: "q-kt-16",
      prompt: "Nên giả thứ nào?",
      options: ["Hàm cộng hai số do bạn viết", "Một hàm định dạng chuỗi", "Cổng thanh toán của bên thứ ba"],
      answerIndex: 2,
      explanation: "Giả ở ranh giới hệ thống; hàm thuần khiết thì gọi thẳng.",
    },
    {
      id: "q-kt-17",
      prompt: "Integration test thường bắt được loại lỗi nào?",
      options: ["Lỗi chính tả trong comment", "Gửi sai tên trường giữa frontend và API", "Lỗi font chữ"],
      answerIndex: 1,
      explanation: "Lỗi ở chỗ nối giữa các thành phần.",
    },
    {
      id: "q-kt-18",
      prompt: "Mỗi integration test nên?",
      options: ["Tự dựng và dọn dữ liệu của mình", "Dùng chung dữ liệu với test trước", "Phụ thuộc thứ tự chạy"],
      answerIndex: 0,
      explanation: "Test độc lập mới đáng tin.",
    },
    {
      id: "q-kt-19",
      prompt: "Cơ sở dữ liệu cho test tích hợp nên?",
      options: ["Bản giả khác loại cho nhanh", "Không dùng cơ sở dữ liệu", "Cùng loại với môi trường thật"],
      answerIndex: 2,
      explanation: "Khác biệt giữa các hệ cơ sở dữ liệu có thể che lỗi.",
    },
    {
      id: "q-kt-20",
      prompt: "Contract test giải quyết vấn đề gì?",
      options: ["Mock và API thật lệch nhau", "Giao diện xấu", "CI chậm"],
      answerIndex: 0,
      explanation: "Hai bên cùng kiểm tra một hợp đồng chung.",
    },
    {
      id: "q-kt-21",
      prompt: "E2E nên bao phủ?",
      options: ["Mọi trường hợp biên của form", "Vài luồng sống còn như đăng nhập, thanh toán", "Từng hàm tiện ích"],
      answerIndex: 1,
      explanation: "E2E chậm và đắt, nên dùng có chọn lọc.",
    },
    {
      id: "q-kt-22",
      prompt: "Cách chờ đúng trong Playwright?",
      options: ["`waitForTimeout(5000)`", "Vòng `while` tự viết", "Dùng khẳng định `expect` tự thử lại"],
      answerIndex: 2,
      explanation: "Chờ cố định vừa chậm vừa không ổn định.",
    },
    {
      id: "q-kt-23",
      prompt: "Bộ chọn nào bền nhất?",
      options: ["`div > div:nth-child(3) > button`", "`getByRole('button', { name: 'Đăng nhập' })`", "`.btn-xyz123`"],
      answerIndex: 1,
      explanation: "Theo vai trò và tên truy cập, gần với người dùng.",
    },
    {
      id: "q-kt-24",
      prompt: "Test E2E đăng nhập lặp lại ở mọi test làm gì xấu?",
      options: ["Chậm và mong manh; nên đăng nhập một lần rồi lưu trạng thái", "Không có hại gì", "Làm tăng độ phủ"],
      answerIndex: 0,
      explanation: "`storageState` lưu phiên để dùng lại.",
    },
    {
      id: "q-kt-25",
      prompt: "Mật khẩu của tài khoản test E2E nên đặt ở đâu?",
      options: ["Viết thẳng trong file test", "Trong README", "Biến môi trường hoặc secrets"],
      answerIndex: 2,
      explanation: "Không đưa bí mật vào mã nguồn.",
    },
    {
      id: "q-kt-26",
      prompt: "Test chập chờn nên xử lý thế nào?",
      options: ["Sửa nguyên nhân hoặc cách ly ngay", "Cứ chạy lại cho đến khi xanh", "Tắt bộ test"],
      answerIndex: 0,
      explanation: "Test không đáng tin làm cả nhóm mất niềm tin.",
    },
    {
      id: "q-kt-27",
      prompt: "Vì sao CI dùng `npm ci` thay `npm install`?",
      options: ["Nhanh hơn vì bỏ qua test", "Cài đúng phiên bản theo lock file, tái lập được", "Cài thêm thư viện mới"],
      answerIndex: 1,
      explanation: "Giữ môi trường CI giống máy phát triển.",
    },
    {
      id: "q-kt-28",
      prompt: "Muốn CI đỏ thì không gộp được cần bật gì?",
      options: ["Tắt CI", "Cho phép đẩy thẳng lên main", "Bảo vệ nhánh yêu cầu kiểm tra trạng thái đạt"],
      answerIndex: 2,
      explanation: "CI chỉ có tác dụng nếu là cửa chắn bắt buộc.",
    },
    {
      id: "q-kt-29",
      prompt: "CI đỏ chỉ trên máy chủ, cục bộ thì xanh. Nên kiểm tra gì trước?",
      options: ["Xoá test", "Khác biệt môi trường: phiên bản Node, biến môi trường, múi giờ", "Đổi tên nhánh"],
      answerIndex: 1,
      explanation: "Tái hiện bằng đúng lệnh CI chạy.",
    },
    {
      id: "q-kt-30",
      prompt: "Bước nào nên chạy sớm nhất trong CI?",
      options: ["Lint và kiểm tra kiểu", "E2E trên ba trình duyệt", "Triển khai"],
      answerIndex: 0,
      explanation: "Bước nhanh và rẻ thất bại sớm giúp phản hồi nhanh.",
    },
  ],
  exercises: [
    {
      id: "tinh-giam-gia",
      title: "Viết hàm giảm giá có kiểm tra đầu vào",
      prompt:
        "Viết hàm `tinhGiamGia(gia, phanTram)` trả về giá sau khi giảm. `gia` phải là số hữu hạn không âm, nếu không ném `RangeError` với thông điệp bắt đầu bằng `\"Giá\"`. `phanTram` phải từ 0 đến 100 (gồm cả hai đầu), nếu không ném `RangeError` với thông điệp bắt đầu bằng `\"Phần trăm\"`. Kết quả làm tròn tới 2 chữ số thập phân. Hàm này đã có bộ test; hãy làm cho nó đạt hết.",
      starter: "function tinhGiamGia(gia, phanTram) {\n  // viết code ở đây\n}\n",
      tests: `
const nem = (f) => { try { f(); } catch (e) { return e; } return null; };
test("giảm 10% của 200", () => assert(tinhGiamGia(200, 10) === 180, "Nhận " + tinhGiamGia(200, 10)));
test("giảm 0% giữ nguyên", () => assert(tinhGiamGia(200, 0) === 200));
test("giảm 100% còn 0", () => assert(tinhGiamGia(200, 100) === 0));
test("làm tròn 2 chữ số", () => assert(tinhGiamGia(99.99, 33) === 66.99, "Nhận " + tinhGiamGia(99.99, 33)));
test("phần trăm quá 100 ném RangeError", () => { const e = nem(() => tinhGiamGia(200, 101)); assert(e instanceof RangeError && e.message.startsWith("Phần trăm"), "Nhận " + e); });
test("phần trăm âm ném RangeError", () => assert(nem(() => tinhGiamGia(200, -1)) instanceof RangeError));
test("giá âm ném RangeError", () => { const e = nem(() => tinhGiamGia(-5, 10)); assert(e instanceof RangeError && e.message.startsWith("Giá")); });
test("giá không hữu hạn ném RangeError", () => assert(nem(() => tinhGiamGia(Infinity, 10)) instanceof RangeError && nem(() => tinhGiamGia(NaN, 10)) instanceof RangeError));
`,
      hint: "Kiểm tra `Number.isFinite(gia) && gia >= 0` trước, rồi phần trăm. Làm tròn bằng `Math.round(x * 100) / 100`.",
    },
    {
      id: "tao-ham-gia",
      title: "Tự viết một hàm spy",
      prompt:
        "Viết hàm `taoHamGia(giaTriTra)` trả về một **hàm giả** `f`. Mỗi lần gọi `f(...args)`: ghi `args` (mảng) vào mảng `f.calls`, và trả về `giaTriTra`. Hàm giả còn có `f.soLanGoi()` trả về số lần đã được gọi, và `f.daGoiVoi(...args)` trả về `true` nếu có ít nhất một lần gọi với đúng các đối số đó (so sánh từng đối số bằng `===`, đúng thứ tự và đủ số lượng). Nếu không truyền `giaTriTra`, hàm trả về `undefined`. Đây chính là ý tưởng bên trong `vi.fn()`.",
      starter: "function taoHamGia(giaTriTra) {\n  // viết code ở đây\n}\n",
      tests: `
test("trả về giá trị đã cho", () => { const f = taoHamGia(42); assert(f() === 42 && f(1, 2) === 42); });
test("không truyền giá trị thì trả undefined", () => assert(taoHamGia()() === undefined));
test("ghi lại đối số từng lần gọi", () => {
  const f = taoHamGia();
  f(1, 2); f("a");
  assert(JSON.stringify(f.calls) === JSON.stringify([[1, 2], ["a"]]), "Nhận " + JSON.stringify(f.calls));
});
test("đếm số lần gọi", () => { const f = taoHamGia(); assert(f.soLanGoi() === 0); f(); f(); assert(f.soLanGoi() === 2); });
test("daGoiVoi đúng đối số", () => { const f = taoHamGia(); f(1, 2); assert(f.daGoiVoi(1, 2) === true && f.daGoiVoi(1) === false && f.daGoiVoi(2, 1) === false && f.daGoiVoi(1, 2, 3) === false); });
test("mỗi hàm giả có lịch sử riêng", () => { const a = taoHamGia(), b = taoHamGia(); a(1); assert(a.soLanGoi() === 1 && b.soLanGoi() === 0); });
`,
      hint: "Khai báo `function f(...args) { f.calls.push(args); return giaTriTra; }`, gán `f.calls = []`, rồi gắn thêm hai phương thức vào `f` và `return f`. `daGoiVoi` dùng `some` trên `f.calls` với kiểm tra độ dài và `every`.",
    },
  ],
};
