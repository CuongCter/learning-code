/** Lời giải mẫu của môn Mạng và HTTP: bảo đảm test của bài tập đúng và đạt được. */
export const mangHttpSolutions: Record<string, string> = {
  "phan-loai-status": `function phanLoaiStatus(ma) {
    if (!Number.isInteger(ma) || ma < 100 || ma > 599) return "khong-hop-le";
    return ["thong-tin", "thanh-cong", "chuyen-huong", "loi-client", "loi-server"][Math.floor(ma / 100) - 1];
  }`,
  "phan-tich-query": `function phanTichQuery(chuoi) {
    const kq = {};
    const s = chuoi.startsWith("?") ? chuoi.slice(1) : chuoi;
    for (const cap of s.split("&")) {
      if (!cap) continue;
      const i = cap.indexOf("=");
      const giaiMa = (t) => decodeURIComponent(t.replace(/\\+/g, " "));
      if (i === -1) kq[giaiMa(cap)] = "";
      else kq[giaiMa(cap.slice(0, i))] = giaiMa(cap.slice(i + 1));
    }
    return kq;
  }`,
};
