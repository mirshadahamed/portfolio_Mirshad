import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "../projects";
import Tilt from "./Tilt";

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Selected projects</h2>
      <div className="project-grid">
        {projects.map((p) => (
          <article key={p.id} className="project">
            <Tilt className="tilt">
              <Image src={p.image} alt={`${p.title} interface`} sizes="(max-width: 900px) 100vw, 45vw" />
            </Tilt>
            <div className="project-head">
              <h3>{p.title}</h3>
              <p className="muted">{p.type}</p>
            </div>
            <p>{p.description}</p>
            <p className="muted">{p.builtWith.join(", ")}</p>
            <a
              className="link"
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${p.link}: ${p.title}`}
            >
              {p.link} <FiArrowUpRight aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
