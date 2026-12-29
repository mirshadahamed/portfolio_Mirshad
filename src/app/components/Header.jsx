import Image from "next/image";
import mark from "../../public/asserts/MA_mark.png";

export default function Header({ hasResume }) {
  return (
    <header className="nav">
      <a href="#home" className="nav-logo">
        <Image src={mark} alt="Mirshad Ahamed, back to top" width={42} height={30} />
      </a>
      <nav aria-label="Main">
        <a href="#projects">Work</a>
        <a href="#services">Services</a>
        {hasResume && (
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
        )}
        <a href="#contact" className="nav-cta">Contact</a>
      </nav>
    </header>
  );
}
