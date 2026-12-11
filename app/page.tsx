import Link from "next/link";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Stack from "../components/Stack";
import CopyEmail from "../components/CopyEmail";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Marquee />

        <section id="dev" className="block">
          <h2>Dev</h2>
          <h3 className="sub">Experience</h3>
          <Experience />

          <h3 className="sub">Projects</h3>
          <Projects />

          <h3 className="sub">Stack</h3>
          <Stack />
        </section>

        <section id="about" className="block">
          <h2>About</h2>
          <p className="lede">
            I’m finishing a BSc in Computer Science at the University of Toronto in 2027, with a focus in Technology Leadership and a minor in Visual Studies. I’m a University of Toronto Scholar and a Loran Scholar.
          </p>
          <p className="contact">
            <CopyEmail email="akshata.s.kulk@gmail.com" />
            <a href="https://github.com/aakshataa">GitHub</a>
            <a href="https://www.linkedin.com/in/akshatakulk/">LinkedIn</a>
          </p>
        </section>
      </main>

      <footer>
        © {new Date().getFullYear()} Akshata Kulkarni
        <Link href="/studio" className="secret" aria-label="Art studio">✿</Link>
      </footer>
    </>
  );
}
