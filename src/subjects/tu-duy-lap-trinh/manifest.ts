import type { SubjectManifest } from "@/core/types";

export const tuDuyLapTrinh: SubjectManifest = {
  id: "tu-duy-lap-trinh",
  title: "Tư duy lập trình",
  description: "Biến, điều kiện, vòng lặp, hàm và cách chia nhỏ một bài toán. Học một lần, dùng cho mọi ngôn ngữ.",
  icon: "TD",
  color: "#0f766e",
  kind: "foundation",
  level: 1,
  usedFor: ["Mọi lộ trình"],
  prerequisites: [],
  supports: ["lesson", "flashcard", "quiz", "exercise"],
  roadmap: [
    {
      id: "may-tinh",
      title: "Máy tính làm việc thế nào",
      lessonIds: ["chuong-trinh-la-gi", "du-lieu-bo-nho", "doc-sua-loi"],
    },
    {
      id: "dieu-khien",
      title: "Cấu trúc điều khiển",
      lessonIds: ["bien-phep-gan", "re-nhanh", "vong-lap", "ham"],
    },
    {
      id: "giai-bai-toan",
      title: "Giải bài toán",
      lessonIds: ["chia-nho-van-de", "ma-gia-luong", "kiem-tra-vi-du"],
    },
  ],
  lessons: [
    { id: "chuong-trinh-la-gi", title: "Chương trình là gì", slug: "chuong-trinh-la-gi", minutes: 14 },
    { id: "du-lieu-bo-nho", title: "Dữ liệu và bộ nhớ", slug: "du-lieu-bo-nho", minutes: 15 },
    { id: "doc-sua-loi", title: "Đọc và sửa lỗi", slug: "doc-sua-loi", minutes: 16 },
    { id: "bien-phep-gan", title: "Biến và phép gán", slug: "bien-phep-gan", minutes: 15 },
    { id: "re-nhanh", title: "Rẽ nhánh", slug: "re-nhanh", minutes: 15 },
    { id: "vong-lap", title: "Lặp", slug: "vong-lap", minutes: 17 },
    { id: "ham", title: "Hàm", slug: "ham", minutes: 17 },
    { id: "chia-nho-van-de", title: "Chia nhỏ vấn đề", slug: "chia-nho-van-de", minutes: 15 },
    { id: "ma-gia-luong", title: "Mã giả và biểu đồ luồng", slug: "ma-gia-luong", minutes: 14 },
    { id: "kiem-tra-vi-du", title: "Kiểm tra bằng ví dụ", slug: "kiem-tra-vi-du", minutes: 14 },
  ],
  cards: [
    {
      id: "td-algo",
      front: "Thuật toán là gì?",
      back: "Chuỗi các bước rõ ràng, hữu hạn dẫn tới kết quả mong muốn, như một công thức nấu ăn.",
    },
    {
      id: "td-program",
      front: "Chương trình làm bốn việc cơ bản nào?",
      back: "Nhận đầu vào, lưu trữ và xử lý dữ liệu, đưa kết quả ra, ra quyết định và lặp lại.",
    },
    {
      id: "td-compile",
      front: "Biên dịch khác thông dịch thế nào?",
      back: "Biên dịch dịch cả chương trình ra mã máy trước khi chạy; thông dịch đọc và thực hiện từng dòng lúc chạy.",
    },
    {
      id: "td-trace",
      front: "Bảng theo dõi (trace table) để làm gì?",
      back: "Ghi giá trị các biến sau mỗi dòng khi chạy tay chương trình, để hiểu hoặc gỡ lỗi.",
    },
    {
      id: "td-errors",
      front: "Ba loại lỗi của chương trình?",
      back: "Lỗi cú pháp (không chạy được), lỗi khi chạy (dừng giữa chừng) và lỗi logic (chạy nhưng kết quả sai).",
    },
    {
      id: "td-bit",
      front: "Bit và byte là gì?",
      back: "Bit là 0 hoặc 1; tám bit là một byte; n bit biểu diễn 2 mũ n giá trị.",
    },
    {
      id: "td-type",
      front: "Kiểu dữ liệu quyết định điều gì?",
      back: "Cách diễn giải dãy bit và các phép toán hợp lệ: số nguyên, số thực, chuỗi, logic, rỗng.",
    },
    {
      id: "td-float",
      front: "Vì sao `0.1 + 0.2` không bằng `0.3`?",
      back: "Số thực nhị phân chỉ xấp xỉ một số giá trị thập phân; so sánh với sai số cho phép và không dùng số thực lưu tiền.",
    },
    {
      id: "td-ram",
      front: "RAM khác ổ đĩa thế nào?",
      back: "RAM rất nhanh nhưng mất dữ liệu khi tắt máy; ổ đĩa chậm hơn nhưng lưu lâu dài.",
    },
    {
      id: "td-ref",
      front: "Giá trị và tham chiếu khác nhau ra sao?",
      back: "Dữ liệu đơn giản lưu trực tiếp trong biến; mảng và đối tượng lưu nơi khác, biến chỉ giữ tham chiếu nên hai biến có thể cùng trỏ một dữ liệu.",
    },
    {
      id: "td-stack",
      front: "Đọc dấu vết ngăn xếp (stack trace) thế nào?",
      back: "Dòng trên cùng là nơi lỗi bắt nguồn; mở đúng file và dòng đó để xem.",
    },
    {
      id: "td-debugflow",
      front: "Quy trình gỡ lỗi có phương pháp?",
      back: "Tái hiện, thu hẹp, đặt giả thuyết, kiểm chứng, sửa nguyên nhân gốc, kiểm tra lại.",
    },
    {
      id: "td-duck",
      front: "Phương pháp con vịt cao su?",
      back: "Giải thích code từng dòng thành lời để phát hiện chỗ mình giả định mà chưa kiểm tra.",
    },
    {
      id: "td-offbyone",
      front: "Lỗi lệch một (off-by-one) là gì?",
      back: "Vòng lặp chạy thừa hoặc thiếu một lần, thường do nhầm `<` và `<=` với chỉ số bắt đầu từ 0.",
    },
    {
      id: "td-assign",
      front: "Dòng `dem = dem + 1` nghĩa là gì?",
      back: "Tính vế phải trước, rồi bỏ kết quả vào biến bên trái; `=` là phép gán, không phải dấu bằng toán học.",
    },
    {
      id: "td-swap",
      front: "Hoán đổi hai biến cần gì?",
      back: "Một biến tạm để cất giá trị cũ, vì ghi đè làm mất giá trị trước đó.",
    },
    {
      id: "td-const",
      front: "Khi nào dùng `const`, khi nào `let`?",
      back: "Mặc định `const`; chỉ dùng `let` khi biến thực sự cần được gán lại.",
    },
    {
      id: "td-mod",
      front: "Phép `%` làm gì và dùng khi nào?",
      back: "Chia lấy dư; kiểm tra chẵn lẻ, chia hết, quay vòng.",
    },
    {
      id: "td-input",
      front: "Vì sao đầu vào từ người dùng cần đổi kiểu?",
      back: "Nó luôn là chuỗi, nên `\"20\" + 1` cho `\"201\"`; phải dùng `Number(...)` trước khi tính.",
    },
    {
      id: "td-ifelse",
      front: "Chuỗi `else if` được kiểm tra thế nào?",
      back: "Từ trên xuống, chạy nhánh đầu tiên đúng rồi bỏ qua phần còn lại, nên thứ tự quan trọng.",
    },
    {
      id: "td-logic",
      front: "Ba toán tử logic?",
      back: "`&&` đúng khi cả hai vế đúng, `||` đúng khi ít nhất một vế đúng, `!` đảo ngược.",
    },
    {
      id: "td-range",
      front: "Kiểm tra x nằm giữa 10 và 20 viết thế nào?",
      back: "`x > 10 && x < 20`; không viết `10 < x < 20` như toán học.",
    },
    {
      id: "td-falsy",
      front: "Những giá trị nào coi là sai trong điều kiện JavaScript?",
      back: "`false`, `0`, chuỗi rỗng, `null`, `undefined`, `NaN`; mọi giá trị khác là đúng.",
    },
    {
      id: "td-guard",
      front: "Trả về sớm (guard clause) là gì?",
      back: "Xử lý các trường hợp loại trừ ở đầu hàm bằng `return` để tránh `if` lồng sâu.",
    },
    {
      id: "td-for",
      front: "Ba phần của vòng `for`?",
      back: "Khởi tạo chạy một lần, điều kiện kiểm tra trước mỗi vòng, bước nhảy chạy sau mỗi vòng.",
    },
    {
      id: "td-while",
      front: "Khi nào dùng `while` thay vì `for`?",
      back: "Khi không biết trước số lần lặp, chỉ biết điều kiện dừng.",
    },
    {
      id: "td-infinite",
      front: "Nguyên nhân thường gặp của vòng lặp vô hạn?",
      back: "Điều kiện không bao giờ sai vì quên cập nhật biến điều kiện.",
    },
    {
      id: "td-patterns",
      front: "Năm mẫu vòng lặp cốt lõi?",
      back: "Tích luỹ, đếm, tìm lớn nhất, tìm kiếm, lọc và biến đổi.",
    },
    {
      id: "td-break",
      front: "`break` và `continue` khác nhau thế nào?",
      back: "`break` thoát hẳn vòng lặp; `continue` bỏ qua phần còn lại của vòng hiện tại.",
    },
    {
      id: "td-func",
      front: "Hàm gồm những thành phần nào?",
      back: "Tên, tham số nhận đầu vào, thân hàm và giá trị trả về bằng `return`.",
    },
    {
      id: "td-return",
      front: "In ra màn hình khác trả về giá trị thế nào?",
      back: "`console.log` chỉ hiển thị; `return` đưa giá trị ra để dùng tiếp, và kết thúc hàm.",
    },
    {
      id: "td-pure",
      front: "Hàm tinh khiết là gì?",
      back: "Cùng đầu vào luôn cho cùng đầu ra và không có tác dụng phụ như sửa biến bên ngoài.",
    },
    {
      id: "td-recursion",
      front: "Đệ quy cần hai thành phần nào?",
      back: "Trường hợp cơ sở (điểm dừng) và bước quy bài toán về phiên bản nhỏ hơn.",
    },
    {
      id: "td-dry",
      front: "DRY nghĩa là gì?",
      back: "Don't Repeat Yourself: đừng lặp code; gói thành hàm để sửa một nơi.",
    },
    {
      id: "td-polya",
      front: "Bốn bước giải bài toán của Pólya?",
      back: "Hiểu bài toán, lên kế hoạch, thực hiện kế hoạch, nhìn lại.",
    },
    {
      id: "td-divide",
      front: "Chia để trị nghĩa là gì?",
      back: "Chia bài toán lớn thành các bài nhỏ dễ giải, tới khi mỗi mảnh là việc đã biết cách làm.",
    },
    {
      id: "td-stuck",
      front: "Khi bị kẹt nên làm gì trước tiên?",
      back: "Quay lại bước hiểu đề, rồi giải ví dụ nhỏ bằng tay hoặc giải bản đơn giản hơn.",
    },
    {
      id: "td-abstraction",
      front: "Trừu tượng hoá là gì?",
      back: "Đặt tên cho một mảnh và dùng nó mà không cần nhớ chi tiết bên trong.",
    },
    {
      id: "td-pseudo",
      front: "Mã giả dùng để làm gì?",
      back: "Mô tả thuật toán bằng chữ có cấu trúc, tách ý tưởng khỏi cú pháp ngôn ngữ.",
    },
    {
      id: "td-flow",
      front: "Hình thoi trong biểu đồ luồng biểu diễn gì?",
      back: "Một quyết định có hai nhánh đúng và sai.",
    },
    {
      id: "td-decision",
      front: "Bảng quyết định giúp gì?",
      back: "Liệt kê mọi tổ hợp điều kiện nên không bỏ sót trường hợp nào.",
    },
    {
      id: "td-expected",
      front: "Vì sao viết kết quả mong đợi trước khi chạy?",
      back: "Để không bị dễ dãi chấp nhận kết quả sau khi đã thấy nó, và để lộ ra các quyết định thiết kế còn thiếu.",
    },
    {
      id: "td-edge",
      front: "Những ví dụ biên nên thử?",
      back: "Rỗng, một phần tử, 0, số âm, đúng ngưỡng, phần tử đầu và cuối.",
    },
    {
      id: "td-regress",
      front: "Hồi quy là gì và phòng ra sao?",
      back: "Sửa chỗ này làm hỏng chỗ khác; chạy lại toàn bộ ví dụ cũ và thêm ví dụ cho mỗi lỗi mới.",
    },
  ],
  quizzes: [
    {
      id: "q-td-1",
      prompt: "Chương trình chạy theo thứ tự nào?",
      options: ["Ngẫu nhiên", "Từ dưới lên", "Từ trên xuống từng câu lệnh, trừ khi có rẽ nhánh hoặc lặp"],
      answerIndex: 2,
      explanation: "Máy tính thực hiện lần lượt, nên đổi thứ tự dòng thì kết quả đổi.",
    },
    {
      id: "q-td-2",
      prompt: "Loại lỗi nào chạy êm không báo gì nhưng kết quả sai?",
      options: ["Lỗi logic", "Lỗi cú pháp", "Lỗi khi chạy"],
      answerIndex: 0,
      explanation: "Máy không hề phàn nàn nên khó tìm nhất.",
    },
    {
      id: "q-td-3",
      prompt: "Công cụ nào giúp chạy tay chương trình?",
      options: ["Cú pháp", "Bảng theo dõi giá trị biến", "Trình biên dịch"],
      answerIndex: 1,
      explanation: "Ghi giá trị biến sau mỗi dòng.",
    },
    {
      id: "q-td-4",
      prompt: "Bao nhiêu giá trị biểu diễn được bằng 8 bit?",
      options: ["8", "64", "256"],
      answerIndex: 2,
      explanation: "2 mũ 8 bằng 256, từ 0 đến 255.",
    },
    {
      id: "q-td-5",
      prompt: "Kết quả của `\"2\" + 3` trong JavaScript?",
      options: ["5", "\"23\"", "Lỗi"],
      answerIndex: 1,
      explanation: "Số được đổi thành chuỗi rồi nối.",
    },
    {
      id: "q-td-6",
      prompt: "Cách đúng để so sánh `0.1 + 0.2` với `0.3`?",
      options: ["So sánh với sai số cho phép", "Dùng `===`", "Dùng `==`"],
      answerIndex: 0,
      explanation: "Số thực nhị phân chỉ xấp xỉ.",
    },
    {
      id: "q-td-7",
      prompt: "Lưu số tiền trong chương trình nên dùng?",
      options: ["Số thực", "Chuỗi", "Số nguyên đơn vị nhỏ nhất (đồng, xu)"],
      answerIndex: 2,
      explanation: "Tránh sai số làm tròn của số thực.",
    },
    {
      id: "q-td-8",
      prompt: "`const y = x;` với `x` là mảng. Sau `y.push(3)` thì `x`?",
      options: ["Cũng có thêm 3", "Không đổi", "Bị xoá"],
      answerIndex: 0,
      explanation: "Hai biến cùng trỏ vào một mảng.",
    },
    {
      id: "q-td-9",
      prompt: "`TypeError: Cannot read properties of undefined` nghĩa là?",
      options: ["Thiếu dấu ngoặc", "Đang truy cập thuộc tính của một giá trị không tồn tại", "Chia cho 0"],
      answerIndex: 1,
      explanation: "Tìm biến nào có thể là `undefined` ở dòng báo lỗi.",
    },
    {
      id: "q-td-10",
      prompt: "Bước đầu tiên khi gỡ lỗi là?",
      options: ["Sửa ngẫu nhiên", "Viết lại toàn bộ", "Tái hiện lỗi ổn định"],
      answerIndex: 2,
      explanation: "Lỗi không tái hiện được thì không sửa được.",
    },
    {
      id: "q-td-11",
      prompt: "`for (let i = 0; i <= ds.length; i++)` mắc lỗi gì?",
      options: ["Thiếu `break`", "Lệch một, vượt quá phần tử cuối", "Vòng lặp vô hạn"],
      answerIndex: 1,
      explanation: "Chỉ số hợp lệ là 0 tới `length - 1`.",
    },
    {
      id: "q-td-12",
      prompt: "Dòng `dem = dem + 1` làm gì?",
      options: ["Tăng dem thêm 1", "Báo lỗi vì vô lý", "So sánh hai vế"],
      answerIndex: 0,
      explanation: "Tính vế phải rồi gán vào biến.",
    },
    {
      id: "q-td-13",
      prompt: "`a = b; b = a;` có hoán đổi được không?",
      options: ["Có", "Báo lỗi", "Không, cả hai đều thành giá trị cũ của b"],
      answerIndex: 2,
      explanation: "Giá trị cũ của a đã bị ghi đè.",
    },
    {
      id: "q-td-14",
      prompt: "Khai báo nào hợp lý cho giá trị không đổi?",
      options: ["`const thueSuat = 0.1;`", "`let t = 0.1;`", "`var x = 0.1;`"],
      answerIndex: 0,
      explanation: "Tên rõ nghĩa và `const` cho biết giá trị cố định.",
    },
    {
      id: "q-td-15",
      prompt: "`10 % 3` bằng?",
      options: ["3", "1", "0"],
      answerIndex: 1,
      explanation: "Phần dư của phép chia.",
    },
    {
      id: "q-td-16",
      prompt: "Cách đúng kiểm tra x giữa 10 và 20?",
      options: ["`10 < x < 20`", "`x > 10 || x < 20`", "`x > 10 && x < 20`"],
      answerIndex: 2,
      explanation: "Cần hai vế nối bằng VÀ.",
    },
    {
      id: "q-td-17",
      prompt: "Điểm 9 vào chuỗi `else if` mà đặt `>= 5` ở đầu. Kết quả?",
      options: ["Giỏi", "Rơi vào nhánh đầu tiên đúng, tức Trung bình", "Xuất sắc"],
      answerIndex: 1,
      explanation: "Nhánh đầu tiên đúng được chạy, nên thứ tự quan trọng.",
    },
    {
      id: "q-td-18",
      prompt: "Trong `switch`, thiếu `break` thì?",
      options: ["Chạy tiếp sang nhánh dưới", "Báo lỗi", "Dừng chương trình"],
      answerIndex: 0,
      explanation: "Hiện tượng rơi xuống (fall-through).",
    },
    {
      id: "q-td-19",
      prompt: "`!(a || b)` tương đương?",
      options: ["`!a || !b`", "`a && b`", "`!a && !b`"],
      answerIndex: 2,
      explanation: "Định luật De Morgan.",
    },
    {
      id: "q-td-20",
      prompt: "Vòng `for (let i = 0; i < 5; i++)` lặp mấy lần?",
      options: ["5", "4", "6"],
      answerIndex: 0,
      explanation: "i nhận 0, 1, 2, 3, 4.",
    },
    {
      id: "q-td-21",
      prompt: "Chưa biết trước số lần lặp, chỉ biết điều kiện dừng. Dùng?",
      options: ["`for` đếm", "`while`", "`switch`"],
      answerIndex: 1,
      explanation: "`while` lặp tới khi điều kiện sai.",
    },
    {
      id: "q-td-22",
      prompt: "Biến `tong` dùng cộng dồn nên khởi tạo ở đâu?",
      options: ["Trong vòng lặp", "Không cần", "Trước vòng lặp, bằng 0"],
      answerIndex: 2,
      explanation: "Khởi tạo trong vòng lặp sẽ bị reset mỗi vòng.",
    },
    {
      id: "q-td-23",
      prompt: "Vòng lặp nào dễ vô hạn?",
      options: ["`for (let i = 0; i < 10; i++)`", "`while (i < 10)` mà không tăng i", "`for (const x of ds)`"],
      answerIndex: 1,
      explanation: "Điều kiện luôn đúng nên không bao giờ dừng.",
    },
    {
      id: "q-td-24",
      prompt: "`continue` trong vòng lặp?",
      options: ["Bỏ qua phần còn lại của vòng hiện tại", "Thoát hẳn vòng lặp", "Kết thúc hàm"],
      answerIndex: 0,
      explanation: "Nhảy sang vòng kế tiếp.",
    },
    {
      id: "q-td-25",
      prompt: "Hàm nào có thể dùng kết quả cho phép tính tiếp?",
      options: ["Hàm chỉ `console.log`", "Cả hai như nhau", "Hàm có `return`"],
      answerIndex: 2,
      explanation: "Hàm chỉ in trả về `undefined`.",
    },
    {
      id: "q-td-26",
      prompt: "Hàm tinh khiết có đặc điểm?",
      options: ["Cùng đầu vào cho cùng đầu ra, không tác dụng phụ", "Luôn dùng biến toàn cục", "Luôn in ra màn hình"],
      answerIndex: 0,
      explanation: "Dễ hiểu và dễ kiểm tra.",
    },
    {
      id: "q-td-27",
      prompt: "Đệ quy thiếu trường hợp cơ sở sẽ?",
      options: ["Chạy nhanh hơn", "Gọi mãi tới tràn bộ nhớ", "Trả về 0"],
      answerIndex: 1,
      explanation: "Báo lỗi tràn ngăn xếp.",
    },
    {
      id: "q-td-28",
      prompt: "Tên hàm nên là?",
      options: ["Một chữ cái", "Số thứ tự", "Động từ nói rõ việc làm, như `tinhThue`"],
      answerIndex: 2,
      explanation: "Tên tốt là tài liệu.",
    },
    {
      id: "q-td-29",
      prompt: "Việc đầu tiên khi nhận đề bài?",
      options: ["Gõ code ngay", "Hiểu rõ đầu vào, đầu ra, ràng buộc, ví dụ", "Tối ưu tốc độ"],
      answerIndex: 1,
      explanation: "Phần lớn thời gian kẹt do hiểu sai hoặc thiếu đề.",
    },
    {
      id: "q-td-30",
      prompt: "Khi chưa thấy cách giải nên?",
      options: ["Giải một ví dụ nhỏ bằng tay", "Chép code bất kỳ", "Bỏ qua bài toán"],
      answerIndex: 0,
      explanation: "Các bước bạn làm bằng tay chính là thuật toán.",
    },
    {
      id: "q-td-31",
      prompt: "Hình thoi trong biểu đồ luồng là?",
      options: ["Bắt đầu", "Một phép tính", "Quyết định với hai nhánh đúng và sai"],
      answerIndex: 2,
      explanation: "Chữ nhật là bước xử lý, bầu dục là bắt đầu hoặc kết thúc.",
    },
    {
      id: "q-td-32",
      prompt: "Nhược điểm của mã giả quá mơ hồ như \"xử lý dữ liệu\"?",
      options: ["Không dịch được sang code", "Chạy chậm", "Tốn bộ nhớ"],
      answerIndex: 0,
      explanation: "Cần đủ chi tiết để dịch mà không phải đoán.",
    },
    {
      id: "q-td-33",
      prompt: "Tập ví dụ cho `laNamNhuan` nên có năm nào để bắt lỗi?",
      options: ["Chỉ 2024", "1900 và 2000", "Chỉ 2023"],
      answerIndex: 1,
      explanation: "Đó là hai trường hợp biên của quy tắc chia hết cho 100 và 400.",
    },
    {
      id: "q-td-34",
      prompt: "Sau khi sửa lỗi, cần làm gì?",
      options: ["Chỉ chạy ví dụ lỗi", "Không cần kiểm tra", "Chạy lại các ví dụ cũ và thêm ví dụ cho lỗi vừa sửa"],
      answerIndex: 2,
      explanation: "Tránh hồi quy: sửa chỗ này làm hỏng chỗ khác.",
    },
    {
      id: "q-td-35",
      prompt: "Vì sao viết kết quả mong đợi trước khi chạy?",
      options: ["Chạy nhanh hơn", "Tránh dễ dãi chấp nhận mọi kết quả", "Ít code hơn"],
      answerIndex: 1,
      explanation: "Dự đoán trước buộc bạn suy nghĩ cụ thể.",
    },
  ],
  exercises: [
    {
      id: "nam-nhuan",
      title: "Năm nhuận",
      prompt:
        "Viết hàm `laNamNhuan(nam)` trả về `true` nếu `nam` là năm nhuận. Một năm là nhuận nếu **chia hết cho 4 nhưng không chia hết cho 100**, **trừ khi** nó chia hết cho 400. Ví dụ 2024 và 2000 là nhuận; 2023 và 1900 thì không.",
      starter: "function laNamNhuan(nam) {\n  // viết code ở đây\n}\n",
      tests: `
test("2024 là năm nhuận", () => assert(laNamNhuan(2024) === true));
test("2023 không nhuận", () => assert(laNamNhuan(2023) === false));
test("1900 không nhuận (chia hết cho 100 nhưng không cho 400)", () => assert(laNamNhuan(1900) === false));
test("2000 nhuận (chia hết cho 400)", () => assert(laNamNhuan(2000) === true));
test("2100 không nhuận", () => assert(laNamNhuan(2100) === false));
test("4 nhuận", () => assert(laNamNhuan(4) === true));
`,
      hint: "Kết hợp ba điều kiện bằng `&&` và `||`: `(chia hết 4 và không chia hết 100) hoặc chia hết 400`. Dùng phép `%`.",
    },
    {
      id: "thong-ke-dat",
      title: "Thống kê điểm đạt",
      prompt:
        "Viết hàm `thongKeDat(diem)` nhận mảng điểm và trả về đối tượng `{ soBan, trungBinh }`. Một bạn **đạt** nếu điểm từ 5 trở lên. `soBan` là số bạn đạt, `trungBinh` là điểm trung bình của **những bạn đạt**. Nếu không ai đạt thì trả về `{ soBan: 0, trungBinh: 0 }`.",
      starter: "function thongKeDat(diem) {\n  // viết code ở đây\n}\n",
      tests: `
test("ví dụ chính", () => {
  const kq = thongKeDat([8, 4, 6, 9, 3]);
  assert(kq.soBan === 3, "soBan phải là 3, nhận " + kq.soBan);
  assert(Math.abs(kq.trungBinh - 23 / 3) < 1e-9, "trungBinh sai: " + kq.trungBinh);
});
test("không ai đạt", () => {
  const kq = thongKeDat([2, 3, 4.9]);
  assert(kq.soBan === 0 && kq.trungBinh === 0, "Nhận " + JSON.stringify(kq));
});
test("danh sách rỗng", () => {
  const kq = thongKeDat([]);
  assert(kq.soBan === 0 && kq.trungBinh === 0);
});
test("điểm đúng 5 tính là đạt", () => {
  const kq = thongKeDat([5]);
  assert(kq.soBan === 1 && kq.trungBinh === 5);
});
test("tất cả đạt", () => {
  const kq = thongKeDat([6, 8, 10]);
  assert(kq.soBan === 3 && kq.trungBinh === 8);
});
`,
      hint: "Duyệt mảng, cộng dồn và đếm những điểm `>= 5`. Trước khi chia, kiểm tra `soBan === 0` để tránh chia cho 0.",
    },
  ],
};
