import { SKILLS } from "../data/portfolio";
import "./Skills.css";

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <h2 className="section-title">Skills & Tools</h2>
        <p className="section-subtitle">
          Technologies and tools I work with regularly.
        </p>

        <div className="grid-2">
          {SKILLS.map((group, i) => (
            <div className="card" key={i}>
              <h3 className="skills-category">{group.category}</h3>
              <div className="skills-items">
                {group.items.map((item, j) => (
                  <span className="tag" key={j}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}