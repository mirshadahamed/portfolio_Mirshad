import { existsSync } from "node:fs";
import { join } from "node:path";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Project";
import Services from "./components/Services";
import ContactMe from "./components/ContactMe";
import Footer from "./components/Footer";

export default function Home() {
  // The resume link appears once public/resume.pdf exists (checked at build time).
  const hasResume = existsSync(join(process.cwd(), "public", "resume.pdf"));

  return (
    <>
      <Header hasResume={hasResume} />
      <main>
        <Hero />
        <Projects />
        <Services />
        <ContactMe />
      </main>
      <Footer hasResume={hasResume} />
    </>
  );
}
