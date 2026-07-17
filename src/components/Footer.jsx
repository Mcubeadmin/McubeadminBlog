import { Link } from "react-router-dom";
import { Mail, Code, Briefcase, CirclePlay, MapPin } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import "./Footer.css";

export default function Footer() {
  const today = new Date();
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3 className="footer-logo">{PROFILE.alias}</h3>
            <p className="footer-tagline">{PROFILE.tagline}</p>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-heading">Pages</h4>
            <Link to="/">Learning</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/videos">Videos</Link>
            <Link to="/resume">Contact</Link>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-heading">Contact</h4>
            <a href={`mailto:${PROFILE.email}`}>
              <Mail size={14} /> {PROFILE.email}
            </a>
            <span className="footer-contact-item">
              <MapPin size={14} /> {PROFILE.location}
            </span>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-heading">Social</h4>
            <div className="footer-socials">
              <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Code size={18} />
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Briefcase size={18} />
              </a>
              <a href={PROFILE.youtube} target="_blank" rel="noreferrer" aria-label="YouTube">
                <CirclePlay size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {today.getFullYear()} {PROFILE.alias}. Built with React.</p>
        </div>
      </div>
    </footer>
  );
}