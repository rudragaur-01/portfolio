import { EMAIL, GITHUB, LINKEDIN } from "@/constants/site";
import CopyEmail from "./CopyEmail";

const Contact = () => (
  <div className="relative isolate overflow-hidden">
    <div aria-hidden className="lamp-glow absolute -bottom-[60%] left-1/2 -z-10 h-full w-[120%] -translate-x-1/2" />
    <section id="contact" className="wrap py-section text-center">
      <h2 className="title">Hiring, or have something to build?</h2>
      <p className="mx-auto mt-5 max-w-[46ch] text-lg text-muted-foreground">
        I work from Noida or remotely, and usually reply within a day.
      </p>
      <a
        href={`mailto:${EMAIL}`}
        className="link mt-12 inline-block decoration-2 text-[clamp(1.5rem,4.6vw,3.75rem)] leading-tight tracking-[-0.03em]"
      >
        {EMAIL}
      </a>
      <div className="mt-10">
        <CopyEmail />
      </div>
    </section>
    <footer className="wrap flex flex-col-reverse items-center gap-4 pb-10 sm:flex-row sm:justify-between">
      <p>© {new Date().getFullYear()} Rudra Gaur</p>
      <div className="flex gap-8">
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="link">LinkedIn</a>
        <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="link">GitHub</a>
      </div>
    </footer>
  </div>
);

export default Contact;
