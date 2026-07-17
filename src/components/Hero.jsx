import { Link } from "react-router-dom";
import { PROFILE } from "../data/portfolio";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container hero-inner">
        <div className="hero-image">
            <img src={PROFILE.photo} alt={PROFILE.name} />
        </div>
        <div className="hero-text">
          <p className="hero-greeting">Hello, I'm</p>
          <h1 className="hero-name">
            {PROFILE.name.split(" ").slice(0, -1).join(" ")}
            <br />
            {/* <span style={{ color: "var(--accent)" }}>
              {PROFILE.name.split(" ").slice(-1)}
            </span> */}
          </h1>
          <p className="hero-title">
            {PROFILE.title}
          </p>
          <p className="hero-tagline">{PROFILE.tagline}</p>
          <div className="hero-buttons">
            <Link to="/projects" className="btn">
              View Projects
            </Link>
            <a href={`mailto:${PROFILE.email}`} className="btn btn-outline">
              Get in Touch
            </a>
          </div>
        </div>


      </div>
    </section>
  );
}