import Image from "next/image";
import desk from "../../public/asserts/my_photo2.png";

const services = [
  ["Web applications", "Fast, scalable and secure web apps, tuned for performance and search."],
  ["Mobile applications", "Smooth mobile apps with offline capability and native device integration."],
  ["UX/UI design", "Intuitive interfaces, taken from wireframes to interactive prototypes."],
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-photo">
        <Image src={desk} alt="Mirshad writing code at a desk" sizes="(max-width: 900px) 100vw, 40vw" />
      </div>
      <div className="about-text">
        <h2>About me</h2>
        <p className="lead">
          I design and engineer digital experiences with a focus on clarity,
          speed and thoughtful details, from product strategy to
          production-ready builds.
        </p>
        <dl>
          {services.map(([title, text]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
