import { existsSync } from "node:fs";
import { join } from "node:path";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Project";
import Skills from "./components/Skills";
import ContactMe from "./components/ContactMe";
import Footer from "./components/Footer";

export default function Home() {
  // The resume links appear once public/resume.pdf exists (checked at build time).
  const hasResume = existsSync(join(process.cwd(), "public", "resume.pdf"));

  return (
    <>
      <Header hasResume={hasResume} />
      <main>
        <Hero hasResume={hasResume} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <ContactMe />
      </main>
      <Footer />
    </>
  );
}
