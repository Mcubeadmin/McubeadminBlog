import { useState, useMemo } from "react";
import { loadArticlesMeta } from "../lib/loadArticles";
import { createSearch, searchArticles } from "../lib/search";
import LearningCard from "../components/LearningCard";
import SearchBar from "../components/SearchBar";
import Tag from "../components/Tag";

const SORT_OPTIONS = ["Newest", "Oldest", "Alphabetical"];

export default function Blogs() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");

  const articles = useMemo(() => loadArticlesMeta(), []);
  const fuse = useMemo(() => createSearch(articles), [articles]);

  // Derive categories from articles
  const categories = useMemo(() => {
    const cats = [...new Set(articles.map((a) => a.category))].sort();
    return ["All", ...cats];
  }, [articles]);

  // Filter + search + sort
  const visible = useMemo(() => {
    let result = [...articles];

    // Category filter
    if (activeCategory !== "All") {
      result = result.filter((a) => a.category === activeCategory);
    }

    // Search
    const searched = searchArticles(fuse, query);
    if (searched !== null) {
      const searchedSlugs = new Set(searched.map((a) => a.slug));
      result = result.filter((a) => searchedSlugs.has(a.slug));
    }

    // Sort
    switch (sortBy) {
      case "Oldest":
        result.sort((a, b) => (a.date < b.date ? -1 : 1));
        break;
      case "Alphabetical":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default: // Newest
        result.sort((a, b) => (a.date > b.date ? -1 : 1));
    }

    return result;
  }, [articles, fuse, query, activeCategory, sortBy]);

  const hasArticles = articles.length > 0;

  return (
    <section className="page-section">
      <div className="container">
        {/* ── Hero ─────────────────────────────────────────────────── */}
        <h2 className="section-title">Mcubeadmin's Learning Hub</h2>
        <p className="section-subtitle">
          I eagerly document what I learn here. Do share and spread the word if you find it helpful!
        </p>

        {!hasArticles ? (
          <div className="learning-empty">
            <p>Nothing here yet.</p>
            <p>
              I'm continuously documenting what I learn. Come back soon.
            </p>
          </div>
        ) : (
          <>
            {/* ── Search ──────────────────────────────────────────────── */}
            <SearchBar query={query} onChange={setQuery} />

            {/* ── Controls row ────────────────────────────────────────── */}
            <div className="learning-controls">
              {/* Category chips */}
              <div className="learning-filters">
                {categories.map((cat) => (
                  <Tag
                    key={cat}
                    label={cat}
                    active={activeCategory === cat}
                    onClick={() => setActiveCategory(cat)}
                  />
                ))}
              </div>

              {/* Sort dropdown */}
              <select
                className="learning-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort articles"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* ── Gallery ──────────────────────────────────────────────── */}
            {visible.length === 0 ? (
              <div className="learning-empty">
                <p>No articles found.</p>
              </div>
            ) : (
              <div className="learning-grid">
                {visible.map((article) => (
                  <LearningCard key={article.slug} article={article} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}