import grayMatter from "gray-matter";

// Vite glob — matches all .md files under /content/ relative to project root
const articleModules = import.meta.glob("/content/**/*.md", {
  eager: true,
  query: "?raw",
});

/**
 * Derive a slug from the file path.
 * e.g. "/content/react/react-hooks-guide.md" → "react-hooks-guide"
 */
function pathToSlug(path) {
  const name = path.split("/").pop().replace(/\.md$/, "");
  return name;
}

/**
 * Calculate reading time from word count.
 */
function calcReadingTime(content) {
  const words = content.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

/**
 * Load all articles, parse frontmatter, return a sorted array.
 */
export function loadArticles() {
  const articles = [];

  for (const [path, mod] of Object.entries(articleModules)) {
    const raw = mod.default || mod;
    const { data, content } = grayMatter(raw);
    const slug = pathToSlug(path);

    articles.push({
      title: data.title || slug,
      description: data.description || "",
      slug,
      category: data.category || "Uncategorized",
      tags: data.tags || [],
      date: data.date ? new Date(data.date).toISOString().split("T")[0] : "",
      readingTime: data.readingTime || calcReadingTime(content),
      content,
    });
  }

  // Sort by date descending (newest first)
  articles.sort((a, b) => (a.date > b.date ? -1 : 1));

  return articles;
}

/**
 * Get metadata only (no content) — lighter payload for the listing page.
 */
export function loadArticlesMeta() {
  return loadArticles().map(({ content, ...meta }) => meta);
}

/**
 * Find a single article by slug, including full content.
 */
export function getArticleBySlug(slug) {
  return loadArticles().find((a) => a.slug === slug) || null;
}