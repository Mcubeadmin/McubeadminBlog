import { ExternalLink, Play } from "lucide-react";
import { YOUTUBE_VIDEOS } from "../data/portfolio";

export default function Videos() {
  return (
    <section className="page-section">
      <div className="container">
        <h2 className="section-title">YouTube Videos</h2>
        <p className="section-subtitle">
          Tutorials, comparisons, and demos on my channel.
        </p>

        {YOUTUBE_VIDEOS.length === 0 ? (
          <div className="blogs-empty">
            <p>No videos yet — coming soon. Check out my channel linked below!</p>
          </div>
        ) : (
          <div className="videos-grid">
            {YOUTUBE_VIDEOS.map((vid, i) => (
              <a
                href={vid.url}
                target="_blank"
                rel="noreferrer"
                className="video-card card"
                key={i}
              >
                <div className="video-thumb">
                  <img src={vid.image} alt={vid.title} />
                  <Play size={32} className="video-play-icon" />
                </div>
                <div className="video-body">
                  <h3 className="video-title">{vid.title}</h3>
                  <p className="video-desc">{vid.desc}</p>
                  <span className="video-watch">
                    Watch on YouTube <ExternalLink size={14} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}