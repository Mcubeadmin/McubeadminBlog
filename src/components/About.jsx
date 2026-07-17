import { Cpu, Code, GraduationCap, FlaskConical } from "lucide-react";
import { ABOUT, WHAT_I_DO } from "../data/portfolio";
import "./About.css";

const ICONS = [Cpu, GraduationCap, Code, FlaskConical];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          I love Building stuff...
        </p>

        <div className="about-content">
          <div className="about-text">
            {ABOUT.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="about-cards">
            {WHAT_I_DO.map((item, i) => {
              const Icon = ICONS[i];
              return (
                <div className="about-card" key={i}>
                  <div className="about-card-icon">
                    <Icon size={22} />
                  </div>
                  <h3 className="about-card-title">{item.title}</h3>
                  <p className="about-card-text">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}