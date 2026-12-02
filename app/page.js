import Link from "next/link";
import Work from "./components/Work";

// The first project is real; the other two are samples. Replace freely.
const projects = [
  { name: "VYRA Nexus", hue: 14, note: "A social-network-style platform with profiles, posts and community spaces, built from a design prototype for a client in Puerto Rico.", meta: "Web app, 2026", href: "#" },
  { name: "Maris Studio", hue: 330, note: "A website for a nail studio, made to show their services and work clearly on a phone.", meta: "Website", href: "#" },
  { name: "Beauty salon website", hue: 270, note: "A website for a beauty salon, in progress: services, prices and an easy way to get in touch.", meta: "Website, in progress", href: "#" },
];

const facts = [
  { label: "Focus", value: "Full stack development and IT support" },
  { label: "Certified", value: "CompTIA A+" },
  { label: "Education", value: "University of Pennsylvania" },
  { label: "Based in", value: "Philadelphia, Pennsylvania" },
  { label: "Working", value: "Independent, for a range of clients" },
];

const approach = [
  "Pages load fast on a phone before they look good on a desktop.",
  "Every site is built so you can change the words and photos yourself.",
  "I stay on after launch to fix, tune and add what you learn you need.",
];

const email = "devgio2026@gmail.com";
const linkedin = "https://www.linkedin.com/in/geovany-cardoza-b4b251317";

// Each letter rises out of a masked line, one after another: the page's single load sequence.
function Line({ text, start }) {
  return (
    <span className="line" aria-hidden="true">
      {[...text].map((c, i) => <span className="ch" style={{ "--i": start + i }} key={i}>{c}</span>)}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">Skip to content</a>
      <div className="progress" aria-hidden="true" />
      <header className="bar wrap">
        <a href="#top">Geovany Cardoza</a>
        <nav aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero wrap">
          <h1 className="name" aria-label="Geovany Cardoza">
            <Line text="Geovany" start={0} />
            <Line text="Cardoza" start={7} />
          </h1>
          <div className="intro">
            <p className="lead">Full stack developer building fast, clear websites for small businesses and the communities they serve.</p>
            <Link className="cta" href="/start">Start a project</Link>
          </div>
        </section>

        <section id="work" className="sec wrap">
          <h2>Selected work</h2>
          <Work projects={projects} />
        </section>

        <section id="about" className="sec wrap">
          <h2>About</h2>
          <div>
            <p className="about-lead">I started in IT support, so I build websites that work and know how to keep them working. Now I design and develop them end to end.</p>
            <dl className="facts">
              {facts.map((f) => (
                <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
              ))}
            </dl>
            <div className="approach">
              {approach.map((a) => <p key={a}>{a}</p>)}
            </div>
          </div>
        </section>

        <section id="contact" className="sec wrap">
          <h2>Contact</h2>
          <div>
            <p className="note-lg">Tell me what you need and when you need it. I reply within a day.</p>
            <p className="social"><Link href="/start">Fill in the project form</Link></p>
            <a className="mail" href={`mailto:${email}`}>{email}</a>
            <p className="social2"><a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></p>
          </div>
        </section>
      </main>

      <footer className="wrap foot">© {new Date().getFullYear()} Geovany Cardoza</footer>
    </>
  );
}