/** Lời giải mẫu của môn React: bảo đảm test của bài tập đúng và đạt được. */
export const reactSolutions: Record<string, string> = {
  "todo-reducer": `function todoReducer(ds, h) {
    switch (h.loai) {
      case "them": return [...ds, { id: h.id, ten: h.ten, xong: false }];
      case "chuyen": return ds.map((v) => (v.id === h.id ? { ...v, xong: !v.xong } : v));
      case "xoa": return ds.filter((v) => v.id !== h.id);
      default: return ds;
    }
  }`,
  "cap-nhat-bat-bien": `function doiThanhPho(nguoi, thanhPho) {
    return { ...nguoi, diaChi: { ...nguoi.diaChi, thanhPho } };
  }`,
  "loc-sap-xep-mon": `function hienThiMon(ds, tuKhoa, sapXep) {
    const k = tuKhoa.trim().toLowerCase();
    const kq = ds.filter((m) => m.ten.toLowerCase().includes(k));
    if (sapXep === "ten") return kq.sort((a, b) => a.ten.localeCompare(b.ten));
    if (sapXep === "soBai") return kq.sort((a, b) => b.soBai - a.soBai);
    return kq;
  }`,
  "fetch-reducer": `function tai(state, h) {
    switch (h.loai) {
      case "bat-dau": return { trangThai: "dang-tai", du: null, loi: null };
      case "thanh-cong": return { trangThai: "xong", du: h.du, loi: null };
      case "that-bai": return { trangThai: "loi", du: null, loi: h.loi };
      default: return state;
    }
  }`,
  "phan-trang": `function phanTrang(ds, trang, kichThuoc) {
    const tongTrang = Math.max(1, Math.ceil(ds.length / kichThuoc));
    const t = Math.min(Math.max(trang, 1), tongTrang);
    return { muc: ds.slice((t - 1) * kichThuoc, t * kichThuoc), trang: t, tongTrang };
  }`,
};
