import Image from "next/image";
import HeroScene from "./HeroScene";
import portrait from "../../public/asserts/my_photo.png";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <HeroScene>
        <h1 aria-label="Mirshad Ahamed">
          <span className="hero-first" aria-hidden="true">Mirshad</span>
          <span className="hero-last" aria-hidden="true">Ahamed</span>
        </h1>
        <Image
          className="hero-photo"
          src={portrait}
          alt="Mirshad Ahamed in a dark blazer and glasses"
          priority
          sizes="(max-width: 760px) 90vw, 50vw"
        />
      </HeroScene>
      <div className="hero-intro">
        <p>
          Full stack developer building calm, high-performance web and mobile
          products, from product strategy to production-ready builds.
        </p>
        <a className="btn" href="#projects">See my work</a>
      </div>
      <p className="hero-status">
        <strong>Open to work</strong>
        New projects, freelance and full-time roles. Based in Sri Lanka, GMT+5:30.
      </p>
    </section>
  );
}
