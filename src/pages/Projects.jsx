import { ExternalLink, FolderGit } from "lucide-react";
import { PROJECTS } from "../data/portfolio";
import "./Projects.css";

export default function ProjectsPage() {
  return (
    <section className="page-section" id="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">
          Things I've built — from full-stack apps to open-source tools.
        </p>

        {PROJECTS.length === 0 ? (
          <p className="projects-empty">
            Projects coming soon. Stay tuned!
          </p>
        ) : (
          <div className="grid-2">
            {PROJECTS.map((proj, i) => (
              <div className="project-card card" key={i}>
                <div className="project-image">
                  <span><img src={proj.image} alt={proj.title} /></span>
                </div>

                <div className="project-body">
                  <h3 className="project-title">{proj.title}</h3>
                  <p className="project-desc">{proj.desc}</p>

                  <div className="project-tags">
                    {proj.tags.map((t, j) => (
                      <span className="tag" key={j}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="project-links">
                    {proj.live && (
                      <a
                        href={proj.live}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link"
                      >
                        <ExternalLink size={14} /> Live Demo
                      </a>
                    )}
                    <br></br>
                    {proj.github && (
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link project-link-gh"
                      >
                        <FolderGit size={14} /> Source
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}