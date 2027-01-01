const groups = [
  ["Frontend", ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"]],
  ["Backend", ["Node.js", "Express", "MongoDB", "PostgreSQL", "Firebase"]],
  ["Mobile", ["React Native", "Kotlin", "Java", "Android SDK", "Expo"]],
  ["Design", ["Figma", "Prototyping", "Design systems"]],
];

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <h2>Skills</h2>
      <dl>
        {groups.map(([name, skills]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>
              {skills.map((skill) => <span key={skill} className="keycap"><span>{skill}</span></span>)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
