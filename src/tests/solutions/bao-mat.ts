/** Lời giải mẫu của môn Bảo mật ứng dụng: bảo đảm test của bài tập đúng và đạt được. */
export const baoMatSolutions: Record<string, string> = {
  "escape-html": `function escapeHtml(s) {
    if (s === null || s === undefined) return "";
    const bang = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return String(s).replace(/[&<>"']/g, (c) => bang[c]);
  }`,
  "danh-gia-mat-khau": `function danhGiaMatKhau(mk) {
    const pho = ["12345678", "password", "matkhau123", "qwertyui"];
    if (mk.length < 8 || pho.includes(mk.toLowerCase()) || new Set(mk).size === 1) return "yeu";
    const nhom = [/[a-z]/, /[A-Z]/, /\\d/, /[^a-zA-Z0-9]/].filter((r) => r.test(mk)).length;
    if (mk.length >= 16 || (mk.length >= 12 && nhom >= 3)) return "manh";
    return "trung-binh";
  }`,
};
