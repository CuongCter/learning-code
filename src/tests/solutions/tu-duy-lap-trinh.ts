/** Lời giải mẫu của môn Tư duy lập trình: bảo đảm test của bài tập đúng và đạt được. */
export const tuDuyLapTrinhSolutions: Record<string, string> = {
  "nam-nhuan": `function laNamNhuan(nam) {
    return (nam % 4 === 0 && nam % 100 !== 0) || nam % 400 === 0;
  }`,
  "thong-ke-dat": `function thongKeDat(diem) {
    let soBan = 0;
    let tong = 0;
    for (const d of diem) {
      if (d >= 5) {
        soBan++;
        tong += d;
      }
    }
    if (soBan === 0) return { soBan: 0, trungBinh: 0 };
    return { soBan, trungBinh: tong / soBan };
  }`,
};
