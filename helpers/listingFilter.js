exports.buildFilter = ({ search = "", category = "" }) => {
  const filter = {};
  const q = search.trim();
  if (q) {
    const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [{ title: rx }, { location: rx }, { country: rx }];
  }
  if (category) filter.category = category;
  return filter;
};
