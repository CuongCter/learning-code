/** Lời giải mẫu của môn API và REST: bảo đảm test của bài tập đúng và đạt được. */
export const apiRestSolutions: Record<string, string> = {
  "tao-query-string": `function taoQuery(tham) {
    const cap = [];
    for (const [k, v] of Object.entries(tham)) {
      for (const x of [].concat(v)) {
        if (x === null || x === undefined || x === "") continue;
        cap.push(encodeURIComponent(k) + "=" + encodeURIComponent(String(x)));
      }
    }
    return cap.length ? "?" + cap.join("&") : "";
  }`,
  "phan-trang-cursor": `function trangTiep(ds, sau, limit) {
    const conLai = ds.filter((x) => sau === null || x.id > sau);
    const du = conLai.slice(0, limit);
    const conTiep = conLai.length > limit;
    return { du, conTiep, conTroTiep: conTiep ? du[du.length - 1].id : null };
  }`,
};
