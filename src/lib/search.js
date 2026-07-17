import Fuse from "fuse.js";

/**
 * Create a Fuse.js search instance configured for article metadata.
 */
export function createSearch(articles) {
  return new Fuse(articles, {
    keys: [
      { name: "title", weight: 3 },
      { name: "description", weight: 1.5 },
      { name: "tags", weight: 2 },
      { name: "category", weight: 2 },
    ],
    threshold: 0.4,
    includeScore: true,
    minMatchCharLength: 2,
  });
}

/**
 * Run a search query and return matching articles.
 * Returns empty array if query is empty or too short.
 */
export function searchArticles(fuse, query) {
  if (!query || query.trim().length < 2) return null;
  const results = fuse.search(query.trim());
  return results.map((r) => r.item);
}