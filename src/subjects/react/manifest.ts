import type { SubjectManifest } from "@/core/types";

export const react: SubjectManifest = {
  id: "react",
  title: "React",
  description: "Thư viện dựng giao diện từ các thành phần nhỏ. Phổ biến nhất ở frontend.",
  icon: "RE",
  color: "#0e7490",
  kind: "tech",
  level: 2,
  usedFor: ["Frontend"],
  prerequisites: ["javascript", "web-co-ban"],
  supports: ["lesson", "flashcard", "quiz", "exercise"],
  roadmap: [
    {
      id: "nen-tang",
      title: "Nền tảng",
      lessonIds: ["component-jsx", "props-state", "su-kien-form", "danh-sach-dieu-kien"],
    },
    {
      id: "hook",
      title: "Hook",
      lessonIds: ["use-effect", "use-ref-memo", "context-reducer", "hook-tu-viet"],
    },
    {
      id: "ung-dung",
      title: "Ứng dụng thật",
      lessonIds: ["dinh-tuyen", "state-lon", "kiem-thu-react", "du-an-todo"],
    },
  ],
  lessons: [
    { id: "component-jsx", title: "Component và JSX", slug: "component-jsx", minutes: 16 },
    { id: "props-state", title: "Props và state", slug: "props-state", minutes: 18 },
    { id: "su-kien-form", title: "Sự kiện và form", slug: "su-kien-form", minutes: 16 },
    { id: "danh-sach-dieu-kien", title: "Danh sách và hiển thị có điều kiện", slug: "danh-sach-dieu-kien", minutes: 13 },
    { id: "use-effect", title: "useEffect và dữ liệu bất đồng bộ", slug: "use-effect", minutes: 18 },
    { id: "use-ref-memo", title: "useRef, useMemo và hiệu năng", slug: "use-ref-memo", minutes: 14 },
    { id: "context-reducer", title: "Context và useReducer", slug: "context-reducer", minutes: 16 },
    { id: "hook-tu-viet", title: "Hook tự viết", slug: "hook-tu-viet", minutes: 14 },
    { id: "dinh-tuyen", title: "Định tuyến", slug: "dinh-tuyen", minutes: 14 },
    { id: "state-lon", title: "Quản lý state lớn", slug: "state-lon", minutes: 15 },
    { id: "kiem-thu-react", title: "Kiểm thử component", slug: "kiem-thu-react", minutes: 17 },
    { id: "du-an-todo", title: "Dự án: ứng dụng việc cần làm", slug: "du-an-todo", minutes: 22 },
  ],
  cards: [
    {
      id: "component-la-gi",
      front: "Component React là gì?",
      back: "Một hàm trả về JSX, mô tả một phần giao diện và có thể tái sử dụng với props khác nhau.",
    },
    {
      id: "jsx-expr",
      front: "Trong JSX, dùng gì để nhúng giá trị JavaScript?",
      back: "Dấu ngoặc nhọn `{ }`, chỉ nhận biểu thức, không nhận câu lệnh như `if` hay `for`.",
    },
    {
      id: "jsx-class",
      front: "JSX viết `class` và `for` thế nào?",
      back: "`className` và `htmlFor`, vì `class` và `for` là từ khoá của JavaScript.",
    },
    {
      id: "props-readonly",
      front: "Props có sửa được trong component con không?",
      back: "Không. Props chỉ đọc, dữ liệu chảy một chiều từ cha xuống con.",
    },
    {
      id: "state-snapshot",
      front: "State là gì trong mỗi lần render?",
      back: "Một ảnh chụp cố định; `setX` đặt lịch cho lần render sau, không đổi biến hiện tại.",
    },
    {
      id: "updater-form",
      front: "Khi nào dùng dạng hàm `setX((cu) => ...)`?",
      back: "Khi giá trị mới phụ thuộc giá trị cũ, nhất là cập nhật nhiều lần liên tiếp.",
    },
    {
      id: "immutable",
      front: "Vì sao không được `push` thẳng vào mảng state?",
      back: "React so sánh tham chiếu; sửa tại chỗ khiến nó không nhận ra thay đổi. Hãy tạo mảng mới.",
    },
    {
      id: "lift-state",
      front: "Hai component cần cùng một dữ liệu thì làm sao?",
      back: "Nâng state lên cha chung gần nhất rồi truyền xuống qua props.",
    },
    {
      id: "controlled-input",
      front: "Controlled input hoạt động thế nào?",
      back: "`value` lấy từ state, `onChange` cập nhật state; React là nguồn sự thật của ô nhập.",
    },
    {
      id: "event-handler",
      front: "Khác nhau giữa `onClick={f}` và `onClick={f()}`?",
      back: "`f` truyền hàm để gọi khi bấm; `f()` chạy ngay lúc render và truyền kết quả.",
    },
    {
      id: "key-purpose",
      front: "Vì sao danh sách cần `key` ổn định, duy nhất?",
      back: "Để React nhận ra phần tử nào thêm, bớt, đổi chỗ và giữ đúng state của từng phần tử.",
    },
    {
      id: "and-zero",
      front: "Cái bẫy của `{n && <X />}` khi `n` là 0?",
      back: "React in chữ `0`. Hãy dùng `n > 0 && <X />` để vế trái là boolean.",
    },
    {
      id: "effect-purpose",
      front: "`useEffect` dùng để làm gì?",
      back: "Đồng bộ với hệ thống ngoài React sau khi render: gọi mạng, hẹn giờ, đăng ký sự kiện.",
    },
    {
      id: "effect-deps",
      front: "Mảng phụ thuộc của `useEffect` chứa gì?",
      back: "Mọi giá trị từ component mà effect đọc; effect chạy lại khi một trong số đó đổi.",
    },
    {
      id: "effect-cleanup",
      front: "Hàm dọn dẹp của effect chạy khi nào?",
      back: "Trước khi effect chạy lại và khi component bị gỡ khỏi trang.",
    },
    {
      id: "not-effect",
      front: "Những việc nào không nên dùng effect?",
      back: "Tính dữ liệu suy ra từ state và props, hoặc phản ứng với thao tác của người dùng (làm trong sự kiện).",
    },
    {
      id: "useref",
      front: "`useRef` khác `useState` ở điểm nào?",
      back: "Đổi `ref.current` không gây render lại; dùng cho phần tử DOM và giá trị ngầm.",
    },
    {
      id: "usememo",
      front: "`useMemo` và `useCallback` có mục đích gì?",
      back: "Ghi nhớ kết quả tính toán hoặc hàm giữa các lần render để tránh làm lại; chỉ dùng sau khi đo thấy chậm.",
    },
    {
      id: "context-use",
      front: "Khi nào dùng Context?",
      back: "Dữ liệu ít đổi mà nhiều component xa nhau cần: giao diện, ngôn ngữ, người dùng đăng nhập.",
    },
    {
      id: "reducer-use",
      front: "Khi nào chuyển từ `useState` sang `useReducer`?",
      back: "Khi nhiều hành động khác nhau cùng cập nhật một state phức tạp, gom logic vào một reducer thuần khiết.",
    },
    {
      id: "hook-rules",
      front: "Hai luật của Hook là gì?",
      back: "Chỉ gọi ở cấp cao nhất (không trong if hay vòng lặp) và chỉ trong component hoặc hook tự viết.",
    },
    {
      id: "custom-hook",
      front: "Hook tự viết là gì?",
      back: "Hàm bắt đầu bằng `use`, gói logic có state hoặc effect để dùng lại; mỗi lần gọi có state riêng.",
    },
    {
      id: "lazy-init",
      front: "Khởi tạo lười của `useState` viết thế nào?",
      back: "`useState(() => giaTriDat)` truyền hàm, React chỉ gọi nó ở lần render đầu.",
    },
    {
      id: "spa-routing",
      front: "Định tuyến SPA hoạt động ra sao?",
      back: "JavaScript đổi URL bằng History API và hiển thị component tương ứng mà không tải lại trang.",
    },
    {
      id: "url-state",
      front: "Trạng thái nào nên nằm trong URL?",
      back: "Thứ cần chia sẻ hoặc đánh dấu được: bộ lọc, từ khoá tìm kiếm, số trang.",
    },
    {
      id: "server-state",
      front: "Vì sao dữ liệu máy chủ cần công cụ riêng?",
      back: "Nó có thể cũ, nhiều nơi dùng chung, cần bộ nhớ đệm, thử lại và làm mới; TanStack Query hay SWR lo việc đó.",
    },
    {
      id: "rtl-philosophy",
      front: "Triết lý của Testing Library là gì?",
      back: "Test càng giống cách người dùng dùng càng đáng tin: tìm theo vai trò, nhãn, chữ thay vì cấu trúc bên trong.",
    },
    {
      id: "by-variants",
      front: "Khác nhau giữa `getBy`, `queryBy` và `findBy`?",
      back: "`getBy` lỗi nếu không có, `queryBy` trả null để khẳng định không có, `findBy` chờ phần tử xuất hiện.",
    },
  ],
  quizzes: [
    {
      id: "q-jsx-1",
      prompt: "Điều nào đúng về JSX?",
      options: ["Là ngôn ngữ riêng chạy thẳng trong trình duyệt", "Là một dạng HTML mà React đọc trực tiếp lúc chạy", "Là cú pháp mô tả giao diện, được công cụ build biến thành lời gọi hàm JavaScript"],
      answerIndex: 2,
      explanation: "JSX không chạy trực tiếp: công cụ build (Vite, Next.js) biến nó thành JavaScript thuần trước khi đến trình duyệt.",
    },
    {
      id: "q-jsx-2",
      prompt: "Component React phải bắt đầu bằng chữ nào để React phân biệt với thẻ HTML?",
      options: ["Chữ hoa, ví dụ `TheHocVien`", "Chữ thường, ví dụ `theHocVien`", "Bắt đầu bằng tiền tố `use`"],
      answerIndex: 0,
      explanation: "Tên bắt đầu bằng chữ hoa là component, chữ thường là thẻ HTML. Tiền tố `use` dành cho hook.",
    },
    {
      id: "q-jsx-3",
      prompt: "Cách đúng để gán lớp CSS cho phần tử trong JSX là gì?",
      options: ["`<div class=\"the\">`", "`<div className=\"the\">`", "`<div css=\"the\">`"],
      answerIndex: 1,
      explanation: "`class` là từ khoá của JavaScript nên JSX dùng `className`.",
    },
    {
      id: "q-jsx-4",
      prompt: "Một component trả về nhiều phần tử cạnh nhau mà không muốn thêm thẻ bọc thừa. Dùng gì?",
      options: ["Một thẻ `<div>` bọc ngoài bắt buộc", "Trả về một mảng không có key", "Fragment `<>...</>`"],
      answerIndex: 2,
      explanation: "Fragment gom nhóm phần tử mà không thêm nút vào DOM.",
    },
    {
      id: "q-pure",
      prompt: "Vì sao component phải thuần khiết trong lúc render?",
      options: ["Để file ngắn hơn", "React có thể gọi render nhiều lần, nên cùng đầu vào phải cho cùng kết quả và không có tác dụng phụ", "Vì JavaScript cấm biến toàn cục"],
      answerIndex: 1,
      explanation: "StrictMode và render đồng thời gọi lại component; render có tác dụng phụ sẽ cho kết quả khó đoán.",
    },
    {
      id: "q-props",
      prompt: "Component con có được sửa trực tiếp `props.ten` không?",
      options: ["Không, props chỉ đọc; muốn đổi thì cha phải truyền giá trị mới", "Có, chỉ cần gán lại", "Có, nhưng chỉ khi dùng `var`"],
      answerIndex: 0,
      explanation: "Props là dữ liệu chảy một chiều từ cha xuống con và không được sửa.",
    },
    {
      id: "q-state-snapshot",
      prompt: "Sau `setDem(dem + 1)` ba lần liên tiếp trong cùng một sự kiện, `dem` ban đầu 0 sẽ thành bao nhiêu?",
      options: ["3", "0", "1, vì cả ba lần đều dùng `dem` của lần render hiện tại là 0"],
      answerIndex: 2,
      explanation: "State là ảnh chụp của lần render. Muốn cộng dồn dùng `setDem((d) => d + 1)`.",
    },
    {
      id: "q-state-mutate",
      prompt: "Cách nào cập nhật state mảng đúng?",
      options: ["`setDs([...ds, moi])`", "`ds.push(moi); setDs(ds)`", "`ds[0] = moi`"],
      answerIndex: 0,
      explanation: "React so sánh tham chiếu; phải tạo mảng mới thì mới nhận ra thay đổi.",
    },
    {
      id: "q-lift",
      prompt: "\"Nâng state lên\" nghĩa là gì?",
      options: ["Chuyển state vào biến toàn cục", "Đặt state ở component cha chung gần nhất rồi truyền xuống con qua props", "Lưu state vào localStorage"],
      answerIndex: 1,
      explanation: "Khi hai component cần cùng dữ liệu, state nằm ở cha chung.",
    },
    {
      id: "q-event-call",
      prompt: "Đoạn nào gắn xử lý sự kiện đúng?",
      options: ["`<button onClick={luu()}>`", "`<button onclick=\"luu()\">`", "`<button onClick={luu}>`"],
      answerIndex: 2,
      explanation: "Truyền hàm, không gọi nó. `luu()` chạy ngay lúc render.",
    },
    {
      id: "q-controlled",
      prompt: "Ô nhập có điều khiển (controlled) nghĩa là gì?",
      options: ["Ô nhập bị khoá, không gõ được", "Giá trị `value` lấy từ state và `onChange` cập nhật state", "Giá trị đọc từ DOM khi gửi form"],
      answerIndex: 1,
      explanation: "Với controlled input, React là nguồn sự thật của giá trị.",
    },
    {
      id: "q-prevent",
      prompt: "Vì sao form React thường gọi `e.preventDefault()` trong `onSubmit`?",
      options: ["Chặn trình duyệt tải lại trang", "Để ngăn người dùng gõ", "Để xoá state"],
      answerIndex: 0,
      explanation: "Mặc định gửi form làm tải lại trang, mất state của ứng dụng một trang.",
    },
    {
      id: "q-key",
      prompt: "`key` trong danh sách dùng để làm gì?",
      options: ["Đặt tên cho lớp CSS", "Mã hoá dữ liệu", "Giúp React nhận ra phần tử nào thêm, bớt, đổi chỗ"],
      answerIndex: 2,
      explanation: "Key là danh tính ổn định của phần tử giữa các lần render.",
    },
    {
      id: "q-key-index",
      prompt: "Khi nào dùng chỉ số mảng làm `key` là rủi ro?",
      options: ["Khi danh sách có thể sắp xếp lại, chèn hoặc xoá giữa", "Khi danh sách chỉ có một phần tử", "Không bao giờ rủi ro"],
      answerIndex: 0,
      explanation: "Chỉ số gắn theo vị trí; vị trí đổi thì state bị gắn nhầm phần tử.",
    },
    {
      id: "q-and-zero",
      prompt: "`{soThongBao && <Chuong />}` với `soThongBao = 0` hiển thị gì?",
      options: ["Không gì cả", "Chữ `0` trên trang", "Lỗi cú pháp"],
      answerIndex: 1,
      explanation: "React vẫn in số 0. Dùng `soThongBao > 0 && ...`.",
    },
    {
      id: "q-effect-deps",
      prompt: "`useEffect(fn, [])` chạy khi nào?",
      options: ["Sau mỗi lần render", "Trước lần render đầu", "Một lần sau lần render đầu tiên"],
      answerIndex: 2,
      explanation: "Mảng phụ thuộc rỗng nghĩa là không phụ thuộc giá trị nào, nên chỉ chạy lúc mount.",
    },
    {
      id: "q-effect-cleanup",
      prompt: "Hàm trả về từ `useEffect` dùng để làm gì?",
      options: ["Trả giá trị cho component", "Dọn dẹp: huỷ hẹn giờ, gỡ listener trước khi effect chạy lại hoặc component bị gỡ", "Khai báo phụ thuộc"],
      answerIndex: 1,
      explanation: "Thiếu dọn dẹp gây rò rỉ và hành vi lặp.",
    },
    {
      id: "q-effect-async",
      prompt: "Vì sao hàm truyền cho `useEffect` không nên là `async`?",
      options: ["Vì nó phải trả về hàm dọn dẹp hoặc undefined, còn hàm async trả về Promise", "Vì async bị cấm trong trình duyệt", "Vì effect chạy đồng bộ"],
      answerIndex: 0,
      explanation: "Khai báo hàm async bên trong effect rồi gọi nó.",
    },
    {
      id: "q-strict",
      prompt: "Vì sao effect chạy hai lần khi phát triển với StrictMode?",
      options: ["Do lỗi của React", "Do trình duyệt", "React cố ý chạy, dọn dẹp, chạy lại để lộ lỗi thiếu dọn dẹp"],
      answerIndex: 2,
      explanation: "Ở bản production chỉ chạy một lần.",
    },
    {
      id: "q-need-effect",
      prompt: "Giá trị `tong` tính từ `gioHang`. Cách nào đúng nhất?",
      options: ["Tính thẳng trong render: `const tong = gioHang.reduce(...)`", "Lưu `tong` vào state và cập nhật bằng effect", "Lưu `tong` vào ref"],
      answerIndex: 0,
      explanation: "Dữ liệu suy ra được thì không lưu, tính khi render.",
    },
    {
      id: "q-abort",
      prompt: "`AbortController` trong effect tải dữ liệu giúp tránh điều gì?",
      options: ["Lỗi cú pháp JSX", "Race condition: phản hồi cũ ghi đè kết quả mới", "Việc render lại"],
      answerIndex: 1,
      explanation: "Dọn dẹp huỷ request cũ khi phụ thuộc đổi.",
    },
    {
      id: "q-ref",
      prompt: "Khi nào dùng `useRef` thay vì `useState`?",
      options: ["Khi muốn giao diện cập nhật", "Khi cần lưu mảng", "Khi giá trị không ảnh hưởng đến giao diện hiển thị, hoặc cần phần tử DOM"],
      answerIndex: 2,
      explanation: "Đổi `ref.current` không gây render lại.",
    },
    {
      id: "q-memo",
      prompt: "`useMemo` nên được xem là gì?",
      options: ["Bảo đảm giá trị không bao giờ tính lại", "Tối ưu hiệu năng; code vẫn phải đúng nếu bỏ nó đi", "Cách thay thế state"],
      answerIndex: 1,
      explanation: "React có thể bỏ giá trị đã nhớ; đừng dựa vào nó cho tính đúng đắn.",
    },
    {
      id: "q-context",
      prompt: "Khi giá trị của Context đổi, điều gì xảy ra?",
      options: ["Mọi component dùng `useContext` đó render lại", "Chỉ Provider render lại", "Không gì cả"],
      answerIndex: 0,
      explanation: "Vì vậy nên chia Context nhỏ và đừng dùng cho dữ liệu đổi liên tục.",
    },
    {
      id: "q-reducer",
      prompt: "Reducer phải có đặc điểm gì?",
      options: ["Được gọi API bên trong", "Có thể dùng `Math.random()` thoải mái", "Thuần khiết: cùng state và hành động cho cùng kết quả, không sửa state cũ"],
      answerIndex: 2,
      explanation: "StrictMode gọi reducer hai lần để phát hiện sai phạm.",
    },
    {
      id: "q-hook-rule",
      prompt: "Điều nào vi phạm luật Hook?",
      options: ["Gọi `useState` trong khối `if`", "Gọi hook ở đầu component", "Gọi hook trong hook tự viết"],
      answerIndex: 0,
      explanation: "Thứ tự gọi hook phải giống nhau mỗi lần render.",
    },
    {
      id: "q-hook-share",
      prompt: "Hai component cùng gọi `useBoDem()`. Họ chia sẻ gì?",
      options: ["Chia sẻ cùng một state", "Chỉ chia sẻ logic; mỗi lần gọi có state riêng", "Chia sẻ biến toàn cục"],
      answerIndex: 1,
      explanation: "Muốn chia sẻ dữ liệu thì dùng Context hoặc nâng state.",
    },
    {
      id: "q-router",
      prompt: "Vì sao dùng `Link` thay vì thẻ `a` để điều hướng nội bộ trong SPA?",
      options: ["Link nhanh hơn do nén ảnh", "Thẻ a bị cấm trong React", "Chuyển trang không tải lại, giữ được state của khung ứng dụng"],
      answerIndex: 2,
      explanation: "Link chặn tải lại và đổi URL bằng History API.",
    },
    {
      id: "q-router-url",
      prompt: "Bộ lọc và số trang nên đặt ở đâu để chia sẻ được cho người khác?",
      options: ["Trong `useState`", "Trong query string của URL", "Trong `useRef`"],
      answerIndex: 1,
      explanation: "State chia sẻ qua URL cho phép đánh dấu và dùng nút Back.",
    },
    {
      id: "q-server-state",
      prompt: "Điều gì đúng về dữ liệu tải từ máy chủ?",
      options: ["Nó thuộc về máy chủ và có thể cũ, nên cần bộ nhớ đệm và làm mới", "Giống hệt state giao diện cục bộ", "Nên sao chép vào mọi component"],
      answerIndex: 0,
      explanation: "Thư viện như TanStack Query và SWR quản lý các việc này.",
    },
    {
      id: "q-test-query",
      prompt: "Trong Testing Library, truy vấn nào nên ưu tiên đầu tiên?",
      options: ["`getByTestId`", "Chọn theo class CSS", "`getByRole` kèm `name`"],
      answerIndex: 2,
      explanation: "Tìm theo vai trò giống cách người dùng và trình đọc màn hình thấy trang.",
    },
    {
      id: "q-test-find",
      prompt: "Phần tử xuất hiện sau khi dữ liệu tải xong nên dùng truy vấn nào?",
      options: ["`findBy...` (chờ rồi mới lỗi)", "`getBy...`", "`queryBy...`"],
      answerIndex: 0,
      explanation: "`getBy` lỗi ngay nếu chưa có; `queryBy` dùng để khẳng định không có.",
    },
    {
      id: "q-test-behavior",
      prompt: "Nên test điều gì ở component?",
      options: ["State nội bộ và số lần render", "Hành vi người dùng thấy và làm được", "Tên biến"],
      answerIndex: 1,
      explanation: "Test hành vi vẫn đúng khi bạn đổi cách cài đặt.",
    },
  ],
  exercises: [
    {
      id: "todo-reducer",
      title: "Reducer danh sách việc",
      prompt:
        "Viết hàm `todoReducer(ds, hanhDong)` theo kiểu reducer của React. `ds` là mảng `{ id, ten, xong }`. Hành động: `{ loai: \"them\", id, ten }` thêm việc mới với `xong: false` vào cuối; `{ loai: \"chuyen\", id }` đảo `xong` của việc có id đó; `{ loai: \"xoa\", id }` bỏ việc đó. Loại khác trả về `ds` nguyên vẹn. Không được sửa mảng gốc.",
      starter: "function todoReducer(ds, hanhDong) {\n  // viết code ở đây\n}\n",
      tests: `
const goc = Object.freeze([Object.freeze({ id: 1, ten: "A", xong: false }), Object.freeze({ id: 2, ten: "B", xong: true })]);
test("thêm việc vào cuối", () => {
  const kq = todoReducer(goc, { loai: "them", id: 3, ten: "C" });
  assert(kq.length === 3 && kq[2].id === 3 && kq[2].xong === false, "Nhận " + JSON.stringify(kq));
});
test("chuyển trạng thái đúng việc", () => {
  const kq = todoReducer(goc, { loai: "chuyen", id: 1 });
  assert(kq[0].xong === true && kq[1].xong === true, "Nhận " + JSON.stringify(kq));
});
test("chuyển hai lần trở lại ban đầu", () => {
  const kq = todoReducer(todoReducer(goc, { loai: "chuyen", id: 2 }), { loai: "chuyen", id: 2 });
  assert(kq[1].xong === true);
});
test("xoá theo id", () => {
  const kq = todoReducer(goc, { loai: "xoa", id: 1 });
  assert(kq.length === 1 && kq[0].id === 2);
});
test("không sửa mảng gốc", () => {
  todoReducer(goc, { loai: "them", id: 9, ten: "Z" });
  assert(goc.length === 2 && goc[0].xong === false);
});
test("hành động lạ trả về ds nguyên vẹn", () => assert(todoReducer(goc, { loai: "khac" }) === goc));
`,
      hint: "Dùng `[...ds, moi]` để thêm, `ds.map(...)` với `{ ...v, xong: !v.xong }` để chuyển, `ds.filter(...)` để xoá. `switch` theo `hanhDong.loai`.",
    },
    {
      id: "cap-nhat-bat-bien",
      title: "Cập nhật đối tượng lồng nhau",
      prompt:
        "Viết hàm `doiThanhPho(nguoi, thanhPho)` trả về một đối tượng người **mới** có `diaChi.thanhPho` đổi thành giá trị mới. Các trường khác giữ nguyên giá trị, và đối tượng gốc không được bị sửa. Ví dụ `nguoi = { ten: \"Lan\", diaChi: { thanhPho: \"Huế\", duong: \"Lê Lợi\" }, soThich: [\"đọc\"] }`.",
      starter: "function doiThanhPho(nguoi, thanhPho) {\n  // viết code ở đây\n}\n",
      tests: `
const nguoi = Object.freeze({
  ten: "Lan",
  diaChi: Object.freeze({ thanhPho: "Huế", duong: "Lê Lợi" }),
  soThich: Object.freeze(["đọc"]),
});
test("đổi thành phố", () => assert(doiThanhPho(nguoi, "Đà Nẵng").diaChi.thanhPho === "Đà Nẵng"));
test("giữ nguyên đường và tên", () => {
  const kq = doiThanhPho(nguoi, "Đà Nẵng");
  assert(kq.diaChi.duong === "Lê Lợi" && kq.ten === "Lan", "Nhận " + JSON.stringify(kq));
});
test("không sửa đối tượng gốc", () => {
  doiThanhPho(nguoi, "Hà Nội");
  assert(nguoi.diaChi.thanhPho === "Huế");
});
test("trả về đối tượng mới ở mọi tầng bị đổi", () => {
  const kq = doiThanhPho(nguoi, "Hà Nội");
  assert(kq !== nguoi && kq.diaChi !== nguoi.diaChi);
});
test("dùng lại phần không đổi", () => assert(doiThanhPho(nguoi, "Hà Nội").soThich === nguoi.soThich));
`,
      hint: "Rải từng tầng: `{ ...nguoi, diaChi: { ...nguoi.diaChi, thanhPho } }`.",
    },
    {
      id: "loc-sap-xep-mon",
      title: "Lọc và sắp xếp danh sách hiển thị",
      prompt:
        "Viết hàm `hienThiMon(ds, tuKhoa, sapXep)`. `ds` là mảng `{ ten, soBai }`. Giữ các môn có `ten` chứa `tuKhoa` (không phân biệt hoa thường, bỏ khoảng trắng đầu cuối của từ khoá; từ khoá rỗng thì giữ tất cả). `sapXep` là `\"ten\"` (A đến Z theo `localeCompare`) hoặc `\"soBai\"` (nhiều bài trước); giá trị khác thì giữ nguyên thứ tự. Trả về mảng mới, không sửa `ds`.",
      starter: "function hienThiMon(ds, tuKhoa, sapXep) {\n  // viết code ở đây\n}\n",
      tests: `
const ds = Object.freeze([
  { ten: "React", soBai: 12 },
  { ten: "JavaScript", soBai: 14 },
  { ten: "HTML và CSS", soBai: 13 },
]);
const ten = (a) => a.map((m) => m.ten).join("|");
test("lọc không phân biệt hoa thường", () => assert(ten(hienThiMon(ds, "  JAVA ", "")) === "JavaScript", "Nhận " + ten(hienThiMon(ds, "  JAVA ", ""))));
test("từ khoá rỗng giữ tất cả", () => assert(hienThiMon(ds, "", "").length === 3));
test("sắp xếp theo tên", () => assert(ten(hienThiMon(ds, "", "ten")) === "HTML và CSS|JavaScript|React", "Nhận " + ten(hienThiMon(ds, "", "ten"))));
test("sắp xếp theo số bài giảm dần", () => assert(ten(hienThiMon(ds, "", "soBai")) === "JavaScript|HTML và CSS|React"));
test("sắp xếp khác giữ thứ tự", () => assert(ten(hienThiMon(ds, "", "khac")) === "React|JavaScript|HTML và CSS"));
test("không sửa mảng gốc", () => { hienThiMon(ds, "", "ten"); assert(ds[0].ten === "React"); });
test("không khớp trả về mảng rỗng", () => assert(hienThiMon(ds, "python", "").length === 0));
`,
      hint: "Chuỗi lọc `filter` + `toLowerCase().includes`, rồi `[...kq].sort(...)` hoặc `toSorted`. `filter` đã trả mảng mới nên có thể sắp xếp thẳng kết quả của nó.",
    },
    {
      id: "fetch-reducer",
      title: "Reducer trạng thái tải dữ liệu",
      prompt:
        "Viết hàm `tai(state, hanhDong)` mô hình hoá trạng thái tải dữ liệu. State có dạng `{ trangThai, du, loi }`. Hành động `{ loai: \"bat-dau\" }` cho `{ trangThai: \"dang-tai\", du: null, loi: null }`. `{ loai: \"thanh-cong\", du }` cho `{ trangThai: \"xong\", du, loi: null }`. `{ loai: \"that-bai\", loi }` cho `{ trangThai: \"loi\", du: null, loi }`. Hành động khác trả về `state` nguyên vẹn.",
      starter: "function tai(state, hanhDong) {\n  // viết code ở đây\n}\n",
      tests: `
const dau = { trangThai: "rong", du: null, loi: null };
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
test("bắt đầu tải", () => assert(eq(tai(dau, { loai: "bat-dau" }), { trangThai: "dang-tai", du: null, loi: null })));
test("thành công giữ dữ liệu", () => {
  const kq = tai({ trangThai: "dang-tai", du: null, loi: null }, { loai: "thanh-cong", du: [1, 2] });
  assert(eq(kq, { trangThai: "xong", du: [1, 2], loi: null }), "Nhận " + JSON.stringify(kq));
});
test("thất bại xoá dữ liệu cũ", () => {
  const kq = tai({ trangThai: "xong", du: [1], loi: null }, { loai: "that-bai", loi: "500" });
  assert(eq(kq, { trangThai: "loi", du: null, loi: "500" }), "Nhận " + JSON.stringify(kq));
});
test("thử lại sau lỗi xoá lỗi cũ", () => {
  const kq = tai({ trangThai: "loi", du: null, loi: "500" }, { loai: "bat-dau" });
  assert(kq.loi === null && kq.trangThai === "dang-tai");
});
test("hành động lạ trả về state cũ", () => assert(tai(dau, { loai: "khac" }) === dau));
`,
      hint: "Một `switch` theo `hanhDong.loai`, mỗi nhánh trả về đối tượng mới đầy đủ ba trường.",
    },
    {
      id: "phan-trang",
      title: "Phân trang danh sách",
      prompt:
        "Viết hàm `phanTrang(ds, trang, kichThuoc)` trả về `{ muc, trang, tongTrang }`. Trang đánh số từ 1. `muc` là các phần tử của trang đó; `tongTrang` là số trang (ít nhất 1, kể cả khi `ds` rỗng); `trang` được ép vào khoảng từ 1 đến `tongTrang` (số quá lớn hoặc nhỏ thì lấy biên gần nhất).",
      starter: "function phanTrang(ds, trang, kichThuoc) {\n  // viết code ở đây\n}\n",
      tests: `
const ds = [1, 2, 3, 4, 5, 6, 7];
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
test("trang đầu", () => assert(eq(phanTrang(ds, 1, 3), { muc: [1, 2, 3], trang: 1, tongTrang: 3 }), "Nhận " + JSON.stringify(phanTrang(ds, 1, 3))));
test("trang cuối thiếu phần tử", () => assert(eq(phanTrang(ds, 3, 3), { muc: [7], trang: 3, tongTrang: 3 })));
test("trang quá lớn ép về trang cuối", () => assert(phanTrang(ds, 99, 3).trang === 3));
test("trang nhỏ hơn 1 ép về 1", () => assert(phanTrang(ds, 0, 3).trang === 1 && phanTrang(ds, -4, 3).muc[0] === 1));
test("danh sách rỗng", () => assert(eq(phanTrang([], 1, 5), { muc: [], trang: 1, tongTrang: 1 }), "Nhận " + JSON.stringify(phanTrang([], 1, 5))));
test("chia hết", () => assert(phanTrang([1, 2, 3, 4], 2, 2).tongTrang === 2));
`,
      hint: "`tongTrang = Math.max(1, Math.ceil(ds.length / kichThuoc))`, ép trang bằng `Math.min(Math.max(trang, 1), tongTrang)`, rồi `slice((trang - 1) * kichThuoc, trang * kichThuoc)`.",
    },
  ],
};
