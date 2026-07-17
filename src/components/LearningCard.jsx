import { Link } from "react-router-dom";
import { Calendar, Clock, ArrowRight } from "lucide-react";

export default function LearningCard({ article }) {
  return (
    <Link to={`/article/${article.slug}`} className="card learning-card">
      <div className="learning-card-meta">
        <span className="learning-card-category">{article.category}</span>
        <div className="learning-card-meta-group">
          {article.date && (
            <span className="learning-card-date">
              <Calendar size={12} />
              {article.date}
            </span>
          )}
          <span className="learning-card-time">
            <Clock size={12} />
            {article.readingTime} min read
          </span>
        </div>
      </div>

      <h3 className="learning-card-title">{article.title}</h3>
      <p className="learning-card-desc">{article.description}</p>

      {article.tags && article.tags.length > 0 && (
        <div className="learning-card-tags">
          {article.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      )}

      <span className="learning-card-read">
        Read article <ArrowRight size={13} />
      </span>
    </Link>
  );
}