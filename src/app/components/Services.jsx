import Image from "next/image";
import desk from "../../public/asserts/my_photo2.png";

const services = [
  {
    title: "Web applications",
    description:
      "Fast, scalable and secure web apps, tuned for performance and search.",
    tech: "Next.js, React, TypeScript, Node.js, Tailwind, MongoDB",
  },
  {
    title: "Mobile applications",
    description:
      "Smooth mobile apps with offline capability and native device integration.",
    tech: "React Native, Kotlin, Firebase, Android SDK",
  },
  {
    title: "UX/UI design",
    description:
      "Intuitive interfaces, taken from wireframes to interactive prototypes.",
    tech: "Figma, prototyping, design systems",
  },
];

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="services-photo">
        <Image src={desk} alt="Mirshad writing code at a desk" sizes="(max-width: 900px) 100vw, 42vw" />
      </div>
      <div className="services-list">
        <h2>What I build</h2>
        {services.map((s) => (
          <div key={s.title} className="service">
            <h3>{s.title}</h3>
            <p>{s.description}</p>
            <p className="service-tech">{s.tech}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
