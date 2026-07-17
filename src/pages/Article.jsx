import { useParams, Link } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import { Calendar, Clock, ArrowLeft, ArrowRight } from "lucide-react";
import { getArticleBySlug, loadArticlesMeta } from "../lib/loadArticles";
import MarkdownRenderer from "../components/MarkdownRenderer";

// ── Extract headings for ToC ────────────────────────────────────────────────
function extractHeadings(markdown) {
  const regex = /^(#{2,3})\s+(.+)$/gm;
  const headings = [];
  let match;
  while ((match = regex.exec(markdown)) !== null) {
    headings.push({
      level: match[1].length,
      text: match[2],
      id: match[2]
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, ""),
    });
  }
  return headings;
}

export default function Article() {
  const { slug } = useParams();
  const [progress, setProgress] = useState(0);

  const article = useMemo(() => getArticleBySlug(slug), [slug]);
  const allArticles = useMemo(() => loadArticlesMeta(), []);
  const headings = useMemo(
    () => (article ? extractHeadings(article.content) : []),
    [article]
  );

  // Reading progress bar
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Previous / Next articles
  const { prev, next } = useMemo(() => {
    const sorted = [...allArticles].sort((a, b) => (a.date > b.date ? -1 : 1));
    const idx = sorted.findIndex((a) => a.slug === slug);
    return {
      prev: idx < sorted.length - 1 ? sorted[idx + 1] : null,
      next: idx > 0 ? sorted[idx - 1] : null,
    };
  }, [allArticles, slug]);

  // Related articles (overlapping tags)
  const related = useMemo(() => {
    if (!article) return [];
    const tagSet = new Set(article.tags);
    return allArticles
      .filter((a) => a.slug !== slug)
      .map((a) => ({
        ...a,
        overlap: a.tags.filter((t) => tagSet.has(t)).length,
      }))
      .filter((a) => a.overlap > 0)
      .sort((a, b) => b.overlap - a.overlap)
      .slice(0, 3);
  }, [article, allArticles, slug]);

  if (!article) {
    return (
      <section className="page-section">
        <div className="container">
          <h2 className="section-title">Article not found</h2>
          <p className="section-subtitle">
            The article you're looking for doesn't exist.
          </p>
          <Link to="/" className="btn">
            <ArrowLeft size={16} /> Back to Learning Hub
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* ── Reading progress bar ──────────────────────────────────────── */}
      <div className="reading-progress-bar" style={{ width: `${progress}%` }} />

      <article className="page-section article-page">
        <div className="container article-container">
          {/* ── Back link ──────────────────────────────────────────────── */}
          <Link to="/" className="article-back">
            <ArrowLeft size={16} /> Back to Learning Hub
          </Link>

          {/* ── Header ────────────────────────────────────────────────── */}
          <header className="article-header">
            <span className="article-category">{article.category}</span>
            <h1 className="article-title">{article.title}</h1>
            <p className="article-desc">{article.description}</p>
            <div className="article-meta">
              {article.date && (
                <span>
                  <Calendar size={14} /> {article.date}
                </span>
              )}
              <span>
                <Clock size={14} /> {article.readingTime} min read
              </span>
            </div>
            {article.tags.length > 0 && (
              <div className="article-tags">
                {article.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          {/* ── Content + ToC ──────────────────────────────────────────── */}
          <div className="article-layout">
            {/* Table of Contents (desktop only) */}
            {headings.length > 0 && (
              <aside className="article-toc">
                <h4 className="toc-title">On this page</h4>
                <nav className="toc-links">
                  {headings.map((h) => (
                    <a
                      key={h.text}
                      href={`#${h.id}`}
                      className={`toc-link toc-level-${h.level}`}
                      onClick={(e) => {
                        e.preventDefault();
                        const el = document.getElementById(h.id);
                        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                    >
                      {h.text}
                    </a>
                  ))}
                </nav>
              </aside>
            )}

            {/* Markdown content */}
            <div className="article-content">
              <MarkdownRenderer content={article.content} />
            </div>
          </div>

          {/* ── Previous / Next ────────────────────────────────────────── */}
          <nav className="article-pagination">
            {prev ? (
              <Link to={`/article/${prev.slug}`} className="pagination-link prev">
                <ArrowLeft size={15} />
                <div>
                  <span className="pagination-label">Previous Article</span>
                  <span className="pagination-title">{prev.title}</span>
                </div>
              </Link>
            ) : (
              <div />
            )}
            {next ? (
              <Link to={`/article/${next.slug}`} className="pagination-link next">
                <div>
                  <span className="pagination-label">Next Article</span>
                  <span className="pagination-title">{next.title}</span>
                </div>
                <ArrowRight size={15} />
              </Link>
            ) : (
              <div />
            )}
          </nav>

          {/* ── Related articles ───────────────────────────────────────── */}
          {related.length > 0 && (
            <section className="article-related">
              <h3 className="related-title">You may also like</h3>
              <div className="related-grid">
                {related.map((a) => (
                  <Link
                    key={a.slug}
                    to={`/article/${a.slug}`}
                    className="card related-card"
                  >
                    <span className="related-category">{a.category}</span>
                    <h4 className="related-heading">{a.title}</h4>
                    <p className="related-desc">{a.description}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
}