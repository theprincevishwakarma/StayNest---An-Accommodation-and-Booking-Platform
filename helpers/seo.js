exports.listingSeo = (listing) => {
  const plain = listing.description
    ?.replace(/<[^>]*>/g, "")
    .replace(/\s+/g, "")
    .trim();
  return {
    seoTitle: `${listing.title} in ${listing.location} | StayNest`,
    seoDescription:
      plain?.slice(0, 150) ||
      `Discover ${listing.title} at ${listing.location}, ${listing.country}. Book your perfect stay with StayNest.`,
  };
};
