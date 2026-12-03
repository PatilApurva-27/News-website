export function filterNewsByRegion(articles, region) {
  if (!Array.isArray(articles)) {
    return [];
  }

  return articles.filter((article) => {
    return (
      String(article.region || "").trim().toLowerCase() ===
      String(region || "").trim().toLowerCase()
    );
  });
}