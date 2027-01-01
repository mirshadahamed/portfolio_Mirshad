import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { GITHUB_URL, LINKEDIN_URL, WHATSAPP_URL } from "../links";
import Badge from "./Badge";

const social = [
  ["GitHub", GITHUB_URL, FaGithub],
  ["LinkedIn", LINKEDIN_URL, FaLinkedinIn],
  ["WhatsApp", WHATSAPP_URL, FaWhatsapp],
];

export default function Hero({ hasResume }) {
  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <p className="hero-status">Available for work</p>
        <h1>Hi, I&apos;m <span className="name">Mirshad Ahamed</span></h1>
        <p className="hero-role">
          A full stack developer in Sri Lanka, building calm, high-performance
          web and mobile products.
        </p>
        <div className="actions">
          <a className="btn" href="#projects">View my projects</a>
          {hasResume ? (
            <a className="btn btn-line" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              Download resume
            </a>
          ) : (
            <a className="btn btn-line" href="#contact">Get in touch</a>
          )}
        </div>
        <ul className="social">
          {social.map(([label, href, Icon]) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                <Icon aria-hidden="true" /> {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <Badge />
    </section>
  );
}
