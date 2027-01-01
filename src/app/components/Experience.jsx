const roles = [
  {
    year: "2024",
    title: "Full stack developer",
    place: "Freelance",
    text: "Building secure, scalable applications with a modern tech stack for clients.",
    tech: "Next.js, React Native, Firebase, TypeScript, Tailwind",
  },
  {
    year: "2023",
    title: "Mobile developer",
    place: "Personal projects",
    text: "Developing cross-platform mobile solutions with a focus on performance and security.",
    tech: "Kotlin, React Native, Android SDK, MongoDB, Firebase",
  },
  {
    year: "2022",
    title: "Web developer",
    place: "Self-taught",
    text: "Mastering web development through intensive learning and practical application.",
    tech: "React, Node.js, Express, JavaScript, CSS",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <h2>Experience</h2>
      <ol>
        {roles.map((role) => (
          <li key={role.year}>
            <p className="year">{role.year}</p>
            <div>
              <h3>{role.title}</h3>
              <p className="place">{role.place}</p>
            </div>
            <div>
              <p>{role.text}</p>
              <p className="muted">{role.tech}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
