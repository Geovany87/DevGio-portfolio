import Link from "next/link";
import RequestForm from "../components/RequestForm";

export const metadata = {
  title: "Start a project | Geovany Cardoza",
  description: "Tell me what kind of website you need and what it should do.",
};

export default function Start() {
  return (
    <>
      <header className="bar wrap">
        <Link href="/">Geovany Cardoza</Link>
        <nav aria-label="Primary"><Link href="/">Back to site</Link></nav>
      </header>
      <main className="fwrap wrap">
        <h1 className="ftitle">Start a project</h1>
        <p className="fintro">Answer what you can. It takes about five minutes, and anything you skip we can sort out on a call. I reply within a day.</p>
        <RequestForm />
      </main>
    </>
  );
}