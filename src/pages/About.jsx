import { Link } from "react-router-dom";
import PortraitField from "../components/PortraitField.jsx";
import Certification from "../components/Certification.jsx";
import { DownloadIcon } from "../components/Icons.jsx";
import { profile, bootcamp, services, certifications } from "../utils/data.js";

export default function About() {
  return (
    <>
      <section className="hero wrap" aria-labelledby="hero-title">
        <PortraitField src={profile.photo756} alt="Portrait of Geovany Cardoza, drawn in dots that move away from your pointer" />
        <div className="hero-copy">
          <p className="availability"><span className="dot" aria-hidden="true" /> Open to full-time roles and freelance work</p>
          <h1 id="hero-title">I build websites that small businesses run themselves.</h1>
          <p className="lead">
            Full stack developer in Philadelphia with a CompTIA A+ background in IT support. Trained at the
            University of Pennsylvania, with three client sites live today.
          </p>
          <p className="actions">
            <Link className="btn" to="/portfolio">See my work</Link>
            <Link className="btn btn-quiet" to="/contact">Contact me</Link>
          </p>
        </div>
      </section>

      <section className="services wrap reveal" aria-labelledby="services-title">
        <h2 id="services-title">What I can do for your team</h2>
        <div className="service-list">
          {services.map((s) => (
            <article className="service" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="bio wrap reveal" aria-labelledby="bio-title">
        <img className="bio-photo" src={profile.photo400} srcSet={`${profile.photo400} 400w, ${profile.photo756} 756w`} sizes="(min-width: 900px) 220px, 160px" alt="Geovany Cardoza in a dark suit and tie, black-and-white portrait" width="756" height="781" loading="lazy" />
        <div className="bio-text">
          <h2 id="bio-title">About me</h2>
          <p>
            I came to development through IT support. I repaired PCs, set up workstations and kept the systems of a
            Philadelphia door and frame manufacturer running. That work taught me to build things that keep working
            after launch day.
          </p>
          <p>
            In 2020 I completed the Penn LPS Coding Boot Camp at the University of Pennsylvania, a full stack program
            built on the MERN stack. Now I design, build and look after websites for small businesses, in English and
            Spanish, from the first sketch to the printed QR code on the front desk.
          </p>
          <dl className="facts">
            <div><dt>Based in</dt><dd>{profile.city}</dd></div>
            <div><dt>Trained at</dt><dd>Penn LPS Coding Boot Camp, 2020</dd></div>
            <div><dt>Certified</dt><dd>CompTIA A+, 2020</dd></div>
            <div><dt>Works in</dt><dd>English and Spanish</dd></div>
          </dl>
        </div>
      </section>

      <section className="certs wrap reveal" aria-labelledby="certs-title">
        <h2 id="certs-title">Credentials</h2>
        <div className="cert-list">
          {certifications.map((c) => <Certification key={c.name} cert={c} />)}
        </div>
      </section>

      <section className="bootcamp wrap reveal" aria-labelledby="camp-title">
        <h2 id="camp-title">What the boot camp taught me, and where it shows</h2>
        <p className="camp-intro">
          The Penn LPS Coding Boot Camp moves from the browser to the server to full applications. These are the
          three stages in the order I learned them, and how each one shows up in work that is live today.
        </p>
        <ol className="phases">
          {bootcamp.map((b) => (
            <li key={b.phase}>
              <h3>{b.phase}</h3>
              <p className="learned">{b.learned.join(", ")}.</p>
              <p className="applied"><span>In my work:</span> {b.applied}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="hire wrap reveal" aria-labelledby="hire-title">
        <h2 id="hire-title">Hiring, or need a website?</h2>
        <p className="lead">I answer within one business day, in English or Spanish.</p>
        <p className="actions">
          <Link className="btn" to="/contact">Contact me</Link>
          <a className="btn btn-quiet" href={profile.resume} download><DownloadIcon /> Download my resume</a>
        </p>
      </section>
    </>
  );
}
