import { FiArrowUp, FiArrowUpRight } from "react-icons/fi";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, WHATSAPP_URL } from "../links";

const pages = [
  ["Home", "#home"],
  ["Work", "#projects"],
  ["Services", "#services"],
  ["Contact", "#contact"],
];

const social = [
  ["LinkedIn", LINKEDIN_URL],
  ["GitHub", GITHUB_URL],
  ["WhatsApp", WHATSAPP_URL],
];

export default function Footer({ hasResume }) {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-lead">
          <p>Open to new projects, freelance and full-time roles.</p>
          <a className="btn" href={`mailto:${EMAIL}`}>Email me</a>
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          {pages.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
          {hasResume && (
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
          )}
        </nav>
        <nav aria-label="Social links">
          <h2>Connect</h2>
          {social.map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer">
              {label} <FiArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
      <div className="footer-legal">
        <p>&copy; 2026 Mirshad Ahamed. All rights reserved.</p>
        <p>Sri Lanka, GMT+5:30</p>
        <a href="#home">Back to top <FiArrowUp aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
