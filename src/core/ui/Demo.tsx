/**
 * Khung hiển thị kết quả của một đoạn HTML/CSS ngay trong bài học.
 * Chạy trong iframe sandbox không cấp quyền nào: không form gửi đi, không điều hướng, không truy cập trang cha.
 * Mặc định cũng không chạy script; đặt `scripts` cho ví dụ JavaScript do chính bài học viết
 * (script vẫn bị cô lập trong origin riêng, không đọc được cookie hay dữ liệu của ứng dụng).
 */
export function Demo({
  html,
  height = 140,
  caption = "Kết quả trên trình duyệt",
  scripts = false,
}: {
  html: string;
  height?: number;
  caption?: string;
  scripts?: boolean;
}) {
  const doc = `<!doctype html><meta charset="utf-8"><style>html{color-scheme:light}body{margin:12px;font:16px/1.5 system-ui,sans-serif;color:#1b1f24;background:#fff}</style>${html}`;
  return (
    <figure className="demo">
      <iframe title={caption} sandbox={scripts ? "allow-scripts" : ""} srcDoc={doc} style={{ height }} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
