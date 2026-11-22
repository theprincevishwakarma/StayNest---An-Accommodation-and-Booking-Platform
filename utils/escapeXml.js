const map = {
  "<": "&lt;",
  ">": "&gt;",
  "&": "&amp;",
  "'": "&apos",
  '"': "&quot;",
};
module.exports = (v) => String(v).replace(/[<>&'"]/g, (c) => map[c]);
