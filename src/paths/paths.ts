import type { CareerPath, PathItem } from "../core/types.ts";

const req = (subjectId: string, why: string): PathItem => ({ subjectId, need: "required", why });
const rec = (subjectId: string, why: string): PathItem => ({ subjectId, need: "recommended", why });

const FIRST_STEPS = {
  id: "khoi-dong",
  title: "Khởi động",
  items: [
    req("tu-duy-lap-trinh", "Hiểu biến, điều kiện, vòng lặp và hàm trước khi chọn ngôn ngữ."),
    req("terminal", "Hầu hết hướng dẫn kỹ thuật đều yêu cầu gõ lệnh."),
    req("git", "Lưu lịch sử code và làm việc nhóm."),
  ],
};

export const careerPaths: CareerPath[] = [
  {
    id: "frontend",
    title: "Frontend",
    summary: "Xây phần người dùng nhìn và bấm vào: trang web, form, biểu đồ, hiệu ứng.",
    fitsFor: "Bạn thích thấy kết quả ngay trên màn hình và quan tâm đến giao diện.",
    duration: "6 đến 9 tháng",
    color: "#b45309",
    icon: "FE",
    stages: [
      FIRST_STEPS,
      {
        id: "nen-web",
        title: "Nền tảng web",
        items: [
          req("web-co-ban", "HTML dựng cấu trúc, CSS tạo giao diện."),
          req("mang-http", "Biết trình duyệt lấy trang từ đâu và vì sao có lỗi 404 hay CORS."),
        ],
      },
      {
        id: "ngon-ngu",
        title: "Ngôn ngữ",
        items: [
          req("javascript", "Ngôn ngữ duy nhất chạy được trong trình duyệt."),
          rec("typescript", "Thêm kiểu để bắt lỗi sớm; hầu hết dự án mới dùng nó."),
        ],
      },
      {
        id: "framework",
        title: "Framework",
        items: [
          req("react", "Chia giao diện thành thành phần nhỏ, dễ tái sử dụng."),
          req("api-rest", "Giao diện lấy dữ liệu từ máy chủ qua API."),
        ],
      },
      {
        id: "chat-luong",
        title: "Làm cho chắc",
        items: [
          rec("kiem-thu", "Sửa giao diện mà không làm hỏng chỗ khác."),
          rec("bao-mat", "Tránh XSS và lộ token ở phía trình duyệt."),
        ],
      },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    summary: "Xây phần chạy trên máy chủ: API, xử lý nghiệp vụ, lưu dữ liệu, xác thực.",
    fitsFor: "Bạn thích logic, dữ liệu và những thứ chạy ngầm phía sau.",
    duration: "8 đến 12 tháng",
    color: "#1d4ed8",
    icon: "BE",
    stages: [
      FIRST_STEPS,
      {
        id: "ngon-ngu",
        title: "Chọn một ngôn ngữ chính",
        pickOne: true,
        items: [
          rec("python", "Dễ vào nhất, nhiều thư viện."),
          rec("java", "Chuẩn của doanh nghiệp, tuyển dụng nhiều."),
          rec("csharp", "Mạnh với hệ sinh thái Microsoft."),
          rec("go", "Đơn giản và nhanh, hợp dịch vụ cloud."),
          rec("javascript", "Dùng chung một ngôn ngữ với frontend."),
          rec("php", "Chạy phần lớn website nhỏ và WordPress, vào nghề nhanh."),
        ],
      },
      {
        id: "du-lieu",
        title: "Dữ liệu",
        items: [
          req("sql", "Hầu hết dữ liệu nghiệp vụ nằm trong cơ sở dữ liệu quan hệ."),
          req("csdl", "Thiết kế bảng đúng để sau này không phải sửa lại."),
        ],
      },
      {
        id: "api",
        title: "Dịch vụ web",
        items: [
          req("mang-http", "Mọi API đều chạy trên HTTP."),
          req("api-rest", "Thiết kế API mà frontend và mobile dùng được."),
        ],
      },
      {
        id: "framework",
        title: "Chọn framework theo ngôn ngữ",
        pickOne: true,
        items: [
          rec("django", "Nếu bạn chọn Python."),
          rec("spring-boot", "Nếu bạn chọn Java."),
          rec("aspnet-core", "Nếu bạn chọn C#."),
          rec("nodejs", "Nếu bạn chọn JavaScript."),
        ],
      },
      {
        id: "van-hanh",
        title: "Đưa lên chạy thật",
        items: [
          req("bao-mat", "Một lỗi bảo mật ở backend ảnh hưởng mọi người dùng."),
          req("kiem-thu", "Test tự động giữ API ổn định khi code thay đổi."),
          rec("docker", "Đóng gói để chạy giống nhau ở mọi nơi."),
          rec("thiet-ke-he-thong", "Chuẩn bị cho lúc người dùng tăng gấp trăm lần."),
        ],
      },
    ],
  },
  {
    id: "fullstack",
    title: "Fullstack",
    summary: "Làm được cả giao diện lẫn máy chủ, tự dựng một sản phẩm từ đầu đến cuối.",
    fitsFor: "Bạn muốn tự làm trọn một sản phẩm hoặc làm ở đội nhỏ.",
    duration: "10 đến 14 tháng",
    color: "#0f766e",
    icon: "FS",
    stages: [
      FIRST_STEPS,
      {
        id: "nen-web",
        title: "Nền tảng web",
        items: [
          req("web-co-ban", "HTML và CSS cho phần giao diện."),
          req("mang-http", "Hiểu đường đi của một request."),
          req("javascript", "Một ngôn ngữ dùng được cả hai phía."),
          rec("typescript", "Chia sẻ kiểu dữ liệu giữa frontend và backend."),
        ],
      },
      {
        id: "frontend",
        title: "Phía giao diện",
        items: [req("react", "Dựng giao diện theo thành phần.")],
      },
      {
        id: "backend",
        title: "Phía máy chủ",
        items: [
          req("nodejs", "Viết API bằng JavaScript, không phải học thêm ngôn ngữ."),
          req("api-rest", "Hợp đồng giữa hai phía."),
          req("sql", "Lưu và truy vấn dữ liệu."),
          req("csdl", "Thiết kế bảng cho đúng."),
        ],
      },
      {
        id: "hoan-thien",
        title: "Hoàn thiện",
        items: [
          req("bao-mat", "Đăng nhập, phân quyền và chống các lỗi phổ biến."),
          rec("kiem-thu", "Test cả hai phía."),
          rec("docker", "Triển khai gọn."),
          rec("ci-cd", "Tự động đưa lên máy chủ khi merge."),
        ],
      },
    ],
  },
  {
    id: "ai-ml",
    title: "AI và Học máy",
    summary: "Xây mô hình học từ dữ liệu, và đưa mô hình vào sản phẩm dùng được.",
    fitsFor: "Bạn thích toán, thí nghiệm và chịu được việc thử nhiều lần mới ra kết quả.",
    duration: "12 đến 18 tháng",
    color: "#9d174d",
    icon: "AI",
    stages: [
      {
        id: "khoi-dong",
        title: "Khởi động",
        items: [
          req("tu-duy-lap-trinh", "Nền tảng trước khi học Python."),
          req("python", "Ngôn ngữ của gần như mọi thư viện AI."),
          req("git", "Theo dõi các thí nghiệm."),
        ],
      },
      {
        id: "toan",
        title: "Toán",
        items: [
          req("toan-ai", "Vector, gradient và xác suất là ngôn ngữ của mô hình."),
          req("thong-ke", "Đánh giá mô hình có thật sự tốt hay chỉ may mắn."),
        ],
      },
      {
        id: "du-lieu",
        title: "Làm việc với dữ liệu",
        items: [
          req("sql", "Lấy dữ liệu huấn luyện từ cơ sở dữ liệu."),
          req("phan-tich-du-lieu", "Làm sạch và khám phá dữ liệu trước khi đưa vào mô hình."),
          rec("truc-quan-hoa", "Nhìn dữ liệu để phát hiện lỗi sớm."),
        ],
      },
      {
        id: "mo-hinh",
        title: "Mô hình",
        items: [
          req("machine-learning", "Các thuật toán nền và cách đánh giá chúng."),
          req("deep-learning", "Mạng nơ-ron cho ảnh, văn bản và âm thanh."),
        ],
      },
      {
        id: "ung-dung",
        title: "Đưa vào sản phẩm",
        items: [
          rec("api-rest", "Phục vụ mô hình qua API."),
          rec("llm-ung-dung", "Xây ứng dụng trên mô hình ngôn ngữ lớn."),
          rec("docker", "Đóng gói mô hình để triển khai."),
        ],
      },
    ],
  },
  {
    id: "data-engineer",
    title: "Kỹ sư dữ liệu",
    summary: "Xây hệ thống đưa dữ liệu từ nhiều nguồn về một nơi sạch, đúng và sẵn sàng để phân tích.",
    fitsFor: "Bạn thích hệ thống chạy ổn định, và hài lòng khi người khác dùng sản phẩm của mình.",
    duration: "10 đến 14 tháng",
    color: "#155e75",
    icon: "DE",
    stages: [
      FIRST_STEPS,
      {
        id: "ngon-ngu",
        title: "Ngôn ngữ chính",
        items: [
          req("python", "Viết script xử lý và điều phối dữ liệu."),
          req("sql", "Công cụ hằng ngày của mọi kỹ sư dữ liệu."),
          rec("bash", "Tự động hoá việc lặp lại trên máy chủ."),
        ],
      },
      {
        id: "du-lieu",
        title: "Lưu trữ dữ liệu",
        items: [
          req("csdl", "Chọn đúng nơi lưu cho từng loại dữ liệu."),
          req("kho-du-lieu", "Thiết kế dữ liệu để phân tích nhanh."),
          rec("dsa", "Hiểu vì sao một truy vấn chậm."),
        ],
      },
      {
        id: "pipeline",
        title: "Đường ống",
        items: [req("data-pipeline", "Thu thập, biến đổi và lập lịch dữ liệu tự động.")],
      },
      {
        id: "ha-tang",
        title: "Hạ tầng",
        items: [
          req("docker", "Chạy job giống nhau ở mọi môi trường."),
          req("cloud", "Dữ liệu và job hầu hết nằm trên cloud."),
          rec("ci-cd", "Triển khai pipeline có kiểm soát."),
        ],
      },
    ],
  },
  {
    id: "data-analyst",
    title: "Phân tích dữ liệu",
    summary: "Biến số liệu thành câu trả lời cho câu hỏi kinh doanh, và trình bày để người khác hành động.",
    fitsFor: "Bạn tò mò về lý do đằng sau con số và thích kể chuyện bằng biểu đồ.",
    duration: "5 đến 8 tháng",
    color: "#a21caf",
    icon: "DA",
    stages: [
      {
        id: "cong-cu",
        title: "Công cụ cốt lõi",
        items: [
          req("sql", "Lấy dữ liệu bạn cần mà không chờ ai xuất file."),
          req("thong-ke", "Biết khi nào một khác biệt là thật."),
        ],
      },
      {
        id: "lap-trinh",
        title: "Tự động hoá",
        items: [
          req("tu-duy-lap-trinh", "Nền để học Python."),
          req("python", "Xử lý dữ liệu mà bảng tính làm không nổi."),
          req("phan-tich-du-lieu", "Làm sạch và khám phá bằng Pandas."),
        ],
      },
      {
        id: "trinh-bay",
        title: "Trình bày",
        items: [
          req("truc-quan-hoa", "Chọn biểu đồ giúp người xem hiểu trong vài giây."),
          rec("git", "Lưu lại các phân tích để làm lại được."),
        ],
      },
      {
        id: "mo-rong",
        title: "Mở rộng",
        items: [
          rec("csdl", "Hiểu dữ liệu được tổ chức ra sao để truy vấn đúng."),
          rec("machine-learning", "Dự đoán thay vì chỉ mô tả."),
        ],
      },
    ],
  },
  {
    id: "mobile",
    title: "Mobile",
    summary: "Xây ứng dụng chạy trên điện thoại: giao diện cảm ứng, dùng offline, thông báo đẩy.",
    fitsFor: "Bạn muốn sản phẩm nằm trong túi người dùng.",
    duration: "8 đến 12 tháng",
    color: "#15803d",
    icon: "MB",
    stages: [
      FIRST_STEPS,
      {
        id: "huong",
        title: "Chọn hướng",
        pickOne: true,
        items: [
          rec("kotlin", "Hướng Android thuần, ngôn ngữ chính thức của Google."),
          rec("javascript", "Hướng đa nền tảng với React Native."),
        ],
      },
      {
        id: "du-lieu",
        title: "Dữ liệu và mạng",
        items: [
          req("api-rest", "Ứng dụng lấy dữ liệu từ máy chủ."),
          req("mang-http", "Xử lý mất mạng và lỗi kết nối."),
        ],
      },
      {
        id: "ung-dung",
        title: "Ứng dụng",
        pickOne: true,
        items: [
          rec("android", "Nếu bạn chọn Kotlin."),
          rec("react-native", "Nếu bạn chọn JavaScript. Cần học React trước."),
        ],
      },
      {
        id: "phat-hanh",
        title: "Phát hành",
        items: [
          rec("kiem-thu", "Phát hành xong khó sửa nhanh, nên test kỹ trước."),
          rec("bao-mat", "Lưu token và dữ liệu cá nhân an toàn."),
        ],
      },
    ],
  },
  {
    id: "devops",
    title: "DevOps",
    summary: "Giúp code từ máy lập trình viên lên máy chủ thật nhanh, an toàn và chạy ổn định.",
    fitsFor: "Bạn thích tự động hoá và xử lý sự cố bằng cách tìm nguyên nhân gốc.",
    duration: "10 đến 14 tháng",
    color: "#4338ca",
    icon: "DO",
    stages: [
      {
        id: "he-thong",
        title: "Nền hệ thống",
        items: [
          req("terminal", "Mọi việc của DevOps bắt đầu từ dòng lệnh."),
          req("he-dieu-hanh", "Hiểu tiến trình, bộ nhớ, file system khi máy chủ có vấn đề."),
          req("mang-http", "Tìm lỗi mạng và cấu hình cân bằng tải."),
          req("git", "Mọi cấu hình đều nằm trong repository."),
        ],
      },
      {
        id: "script",
        title: "Viết script",
        items: [
          req("bash", "Tự động hoá việc lặp lại."),
          rec("python", "Viết công cụ phức tạp hơn script shell."),
          rec("go", "Phần lớn công cụ cloud hiện đại viết bằng Go."),
        ],
      },
      {
        id: "container",
        title: "Container và cloud",
        items: [
          req("docker", "Đơn vị triển khai chuẩn."),
          req("cloud", "Nơi hầu hết hệ thống chạy."),
          req("kubernetes", "Điều phối nhiều container ở quy mô lớn."),
        ],
      },
      {
        id: "cloud",
        title: "Tự động hoá",
        items: [
          req("ci-cd", "Tự động hoá build, test và triển khai."),
          rec("thiet-ke-he-thong", "Hiểu hệ thống bạn đang vận hành."),
          rec("bao-mat", "Bảo vệ hạ tầng và bí mật."),
        ],
      },
    ],
  },
  {
    id: "game",
    title: "Game",
    summary: "Làm trò chơi: nhân vật, vật lý, đồ hoạ và cảm giác khi chơi.",
    fitsFor: "Bạn thích làm ra thứ vui và chịu khó tinh chỉnh từng chi tiết nhỏ.",
    duration: "10 đến 16 tháng",
    color: "#c2410c",
    icon: "GM",
    stages: [
      FIRST_STEPS,
      {
        id: "ngon-ngu",
        title: "Chọn ngôn ngữ",
        pickOne: true,
        items: [
          rec("csharp", "Đi cùng Unity, dễ vào hơn."),
          rec("cpp", "Đi cùng Unreal và engine tự viết, đòi hỏi cao hơn."),
        ],
      },
      {
        id: "engine",
        title: "Engine",
        pickOne: true,
        items: [
          rec("unity", "Nếu bạn chọn C#."),
          rec("unreal-engine", "Nếu bạn chọn C++."),
        ],
      },
      {
        id: "nen-tang",
        title: "Kiến thức hỗ trợ",
        items: [
          req("dsa", "Tìm đường, va chạm và quản lý hàng nghìn đối tượng."),
          rec("he-dieu-hanh", "Hiểu bộ nhớ và luồng khi tối ưu hiệu năng."),
          rec("toan-ai", "Vector và ma trận dùng cho chuyển động và đồ hoạ."),
        ],
      },
    ],
  },
  {
    id: "cybersecurity",
    title: "An ninh mạng",
    summary: "Bảo vệ hệ thống bằng cách hiểu cách chúng bị tấn công: tìm lỗ hổng, vá và theo dõi.",
    fitsFor: "Bạn thích tìm hiểu cách mọi thứ hỏng và nghĩ như kẻ đối đầu.",
    duration: "12 đến 18 tháng",
    color: "#991b1b",
    icon: "SC",
    stages: [
      {
        id: "nen",
        title: "Nền hệ thống",
        items: [
          req("tu-duy-lap-trinh", "Đọc được code là bước đầu để tìm lỗi trong nó."),
          req("terminal", "Công cụ bảo mật chủ yếu chạy trên dòng lệnh."),
          req("he-dieu-hanh", "Hiểu tiến trình, quyền và file system."),
          req("mang-http", "Nơi phần lớn tấn công xảy ra."),
        ],
      },
      {
        id: "script",
        title: "Viết công cụ",
        items: [
          req("python", "Viết nhanh công cụ quét và phân tích."),
          req("bash", "Nối các công cụ lại với nhau."),
          rec("c", "Hiểu lỗi bộ nhớ như tràn bộ đệm."),
        ],
      },
      {
        id: "bao-mat",
        title: "Bảo mật",
        items: [
          req("bao-mat", "Các lỗi phổ biến và cách phòng."),
          req("pentest", "Thực hành tìm lỗ hổng một cách hợp pháp."),
        ],
      },
      {
        id: "ha-tang",
        title: "Hạ tầng",
        items: [
          rec("cloud", "Cấu hình sai trên cloud là nguồn sự cố lớn."),
          rec("docker", "Hiểu cách cô lập ứng dụng."),
        ],
      },
    ],
  },
  {
    id: "embedded",
    title: "Hệ thống nhúng",
    summary: "Lập trình chip trong thiết bị: cảm biến, robot, đồ gia dụng, xe cộ.",
    fitsFor: "Bạn thích phần cứng thật và muốn thấy code làm một thứ chuyển động.",
    duration: "12 đến 18 tháng",
    color: "#854d0e",
    icon: "EM",
    stages: [
      {
        id: "nen",
        title: "Nền",
        items: [
          req("tu-duy-lap-trinh", "Nền trước khi học C."),
          req("dien-tu-so", "Hiểu mạch và tín hiệu mà code điều khiển."),
          req("he-dieu-hanh", "Bộ nhớ, ngắt và tiến trình trên quy mô nhỏ."),
          rec("git", "Quản lý phiên bản firmware."),
        ],
      },
      {
        id: "ngon-ngu",
        title: "Ngôn ngữ",
        items: [
          req("c", "Ngôn ngữ chính của firmware."),
          rec("cpp", "Dùng khi dự án lớn cần hướng đối tượng."),
          rec("rust", "Lựa chọn mới cho firmware an toàn bộ nhớ."),
        ],
      },
      {
        id: "phan-cung",
        title: "Phần cứng",
        items: [
          req("vi-dieu-khien", "Chạy code đầu tiên trên chip thật."),
          req("rtos", "Chạy nhiều tác vụ mà vẫn đúng hạn."),
        ],
      },
    ],
  },
];
