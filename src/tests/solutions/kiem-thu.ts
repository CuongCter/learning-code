/** Lời giải mẫu của môn Kiểm thử phần mềm: bảo đảm test của bài tập đúng và đạt được. */
export const kiemThuSolutions: Record<string, string> = {
  "tinh-giam-gia": `function tinhGiamGia(gia, phanTram) {
    if (!Number.isFinite(gia) || gia < 0) throw new RangeError("Giá không hợp lệ");
    if (!(phanTram >= 0 && phanTram <= 100)) throw new RangeError("Phần trăm phải từ 0 đến 100");
    return Math.round(gia * (100 - phanTram)) / 100;
  }`,
  "tao-ham-gia": `function taoHamGia(giaTriTra) {
    function f(...args) { f.calls.push(args); return giaTriTra; }
    f.calls = [];
    f.soLanGoi = () => f.calls.length;
    f.daGoiVoi = (...args) =>
      f.calls.some((c) => c.length === args.length && c.every((x, i) => x === args[i]));
    return f;
  }`,
};
