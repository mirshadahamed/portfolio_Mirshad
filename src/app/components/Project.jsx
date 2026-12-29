import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import smMotors from "../../public/asserts/SM-.jpeg";
import bucksy from "../../public/asserts/bucksy.jpg";
import thinkEdge from "../../public/asserts/think-edge.png";
import studentOs from "../../public/asserts/studentos-live.png";

const projects = [
  {
    title: "StudentOS",
    kind: "Full stack web app",
    description:
      "One place for students to manage productivity, wellness and money, with suggestions from Gemini AI.",
    features: ["Mood tracking", "Finance management", "AI assistance", "Personal dashboard"],
    tech: ["Next.js", "React", "MongoDB", "Gemini AI", "Tailwind CSS"],
    href: "https://student-os-ten-rho.vercel.app",
    link: "Visit live site",
    image: studentOs,
    bg: "#0f4a33",
    ink: "#ffffff",
  },
  {
    title: "SM Motors",
    kind: "Web app",
    description:
      "An online store for vehicle spare parts, with search, customer accounts and user feedback.",
    features: ["Parts catalogue", "Search", "Sign-in", "User feedback"],
    tech: ["Next.js", "Tailwind CSS", "MongoDB"],
    href: "https://github.com/mirshadahamed/SM-Motors",
    link: "View code",
    image: smMotors,
    bg: "#a81a20",
    ink: "#ffffff",
  },
  {
    title: "Bucksy",
    kind: "Android app",
    description:
      "A personal finance tracker that turns everyday spending into budgets and useful insights.",
    features: ["Expense tracking", "Budgeting", "Notifications"],
    tech: ["Kotlin", "Java", "SQLite"],
    href: "https://github.com/mirshadahamed/Bucksy",
    link: "View code",
    image: bucksy,
    bg: "#33256e",
    ink: "#ffffff",
  },
  {
    title: "ThinkEdge",
    kind: "Web app",
    description:
      "An e-learning platform for managing courses, learners, instructors and their progress.",
    features: ["Course management", "Enrolment and progress", "Learning analytics", "Student dashboard"],
    tech: ["React", "Express", "MongoDB", "Node.js"],
    href: "https://github.com/mirshadahamed/ThinkEdge",
    link: "View code",
    image: thinkEdge,
    bg: "#0c5a55",
    ink: "#ffffff",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="work">
      <h2>Selected work</h2>
      {projects.map((p) => (
        <article key={p.title} className="panel" style={{ background: p.bg, color: p.ink }}>
          <div className="panel-text">
            <p>{p.kind}</p>
            <h3>{p.title}</h3>
            <p className="panel-lead">{p.description}</p>
            <ul>
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <p>Built with {p.tech.join(", ")}</p>
            <a
              className="btn"
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${p.link}: ${p.title}`}
            >
              {p.link} <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <div className="panel-image">
            <Image src={p.image} alt={`${p.title} interface`} sizes="(max-width: 900px) 100vw, 60vw" />
          </div>
        </article>
      ))}
    </section>
  );
}
