/**
 * Khung hiển thị kết quả của một đoạn HTML/CSS ngay trong bài học.
 * Chạy trong iframe sandbox không cấp quyền nào: không script, không form gửi đi, không điều hướng.
 */
export function Demo({
  html,
  height = 140,
  caption = "Kết quả trên trình duyệt",
}: {
  html: string;
  height?: number;
  caption?: string;
}) {
  const doc = `<!doctype html><meta charset="utf-8"><style>html{color-scheme:light}body{margin:12px;font:16px/1.5 system-ui,sans-serif;color:#1b1f24;background:#fff}</style>${html}`;
  return (
    <figure className="demo">
      <iframe title={caption} sandbox="" srcDoc={doc} style={{ height }} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
