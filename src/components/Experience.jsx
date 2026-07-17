import { Briefcase, GraduationCap, Award } from "lucide-react";
import { EXPERIENCE, EDUCATION, ACHIEVEMENTS } from "../data/portfolio";
import "./Experience.css";

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <h2 className="section-title">Experience & Education</h2>
        <p className="section-subtitle">
          My professional journey and academic background.
        </p>

        <div className="exp-grid">
          {/* Work Experience */}
          <div>
            <h3 className="exp-section-header">
              <Briefcase size={18} />
              Work Experience
            </h3>

            {EXPERIENCE.map((job, i) => (
              <div className="timeline-item" key={i}>
                <div className="timeline-dot" />
                <div className="timeline-header">
                  <span className="timeline-role">{job.role}</span>
                  <span className="timeline-period">{job.period}</span>
                </div>
                <div className="timeline-company">
                  {job.company} &middot; {job.location}
                </div>
                <ul className="timeline-points">
                  {job.points.map((pt, j) => (
                    <li key={j}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education */}
          <div>
            <h3 className="exp-section-header">
              <GraduationCap size={18} />
              Education
            </h3>

            {EDUCATION.map((edu, i) => (
              <div className="timeline-item" key={i}>
                <div className="timeline-dot" />
                <div className="timeline-header">
                  <span className="timeline-role">{edu.degree}</span>
                  <span className="timeline-period">{edu.period}</span>
                </div>
                <div className="timeline-company">{edu.institution}</div>
                <div className="timeline-grade">{edu.grade}</div>
                {edu.note && <p className="timeline-note">{edu.note}</p>}
              </div>
            ))}

            {/* Achievements */}
            <h3 className="exp-section-header" style={{ marginTop: 36 }}>
              <Award size={18} />
              Achievements
            </h3>
            <div className="card">
              <ul className="achievements-list">
                {ACHIEVEMENTS.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}