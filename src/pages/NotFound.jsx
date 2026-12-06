import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="wrap page">
        <h1>This page does not exist</h1>
        <p className="lead">The link may be old or mistyped.</p>
        <p><Link className="btn" to="/">Go to About Me</Link></p>
      </main>
      <Footer />
    </>
  );
}
