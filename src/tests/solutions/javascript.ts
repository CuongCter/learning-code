/** Lời giải mẫu của môn JavaScript: bảo đảm test của bài tập đúng và đạt được. */
export const javascriptSolutions: Record<string, string> = {
  "fizz-buzz": `function fizzBuzz(n) {
    const kq = [];
    for (let i = 1; i <= n; i++) {
      if (i % 15 === 0) kq.push("FizzBuzz");
      else if (i % 3 === 0) kq.push("Fizz");
      else if (i % 5 === 0) kq.push("Buzz");
      else kq.push(String(i));
    }
    return kq;
  }`,
  "dao-chuoi": `function daoChuoi(s) { return s.split("").reverse().join(""); }`,
  "dem-nguyen-am": `function demNguyenAm(s) {
    const gon = s.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").replace(/đ/g, "d");
    return (gon.match(/[aeiouy]/gi) ?? []).length;
  }`,
  "tong-mang": `function tongMang(ds) { return ds.reduce((tich, x) => tich + x, 0); }`,
  "nhom-theo": `function nhomTheo(ds, hamKhoa) {
    return ds.reduce((kq, x) => {
      const k = hamKhoa(x);
      (kq[k] ??= []).push(x);
      return kq;
    }, {});
  }`,
  "loai-trung": `function loaiTrung(ds) { return [...new Set(ds)]; }`,
  "tao-bo-dem": `function taoBoDem(batDau = 0) {
    let gia = batDau;
    return { tang() { gia++; }, giam() { gia--; }, giaTri: () => gia };
  }`,
  "la-hoi-van": `function laDoiXung(s) {
    const t = s.toLowerCase().replace(/[^a-z0-9]/g, "");
    return t === t.split("").reverse().join("");
  }`,
  "sang-camel-case": `function sangCamelCase(s) {
    const tu = s.trim().toLowerCase().split(/\\s+/).filter(Boolean);
    return tu.map((t, i) => (i === 0 ? t : t[0].toUpperCase() + t.slice(1))).join("");
  }`,
  "tron-mang-sap-xep": `function tronMang(a, b) {
    const kq = [];
    let i = 0, j = 0;
    while (i < a.length && j < b.length) kq.push(a[i] <= b[j] ? a[i++] : b[j++]);
    while (i < a.length) kq.push(a[i++]);
    while (j < b.length) kq.push(b[j++]);
    return kq;
  }`,
  "lay-theo-duong-dan": `function layTheoDuongDan(obj, duongDan, macDinh) {
    const kq = duongDan.split(".").reduce((tich, khoa) => tich?.[khoa], obj);
    return kq === undefined ? macDinh : kq;
  }`,
};
