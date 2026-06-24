import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

export default function Contact() {
  return (
    <section id="contact" className="bg-bg-secondary px-6 py-32 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <Reveal>
          <SectionLabel>Contact</SectionLabel>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="font-serif text-[52px] leading-tight text-ink">
            Work With Ashan.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-[520px] text-base text-muted">
            I work with 3–5 organizations per quarter. Applications are
            reviewed personally. Structural engagements only. No agencies. No
            optimization projects.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <a
            href="mailto:ashan@ashanveymont.com"
            className="mt-10 rounded-full border border-ink px-8 py-3 text-sm text-ink transition-colors duration-300 hover:bg-ink hover:text-bg"
          >
            Request Private Consulting
          </a>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col items-center gap-3 text-[13px] text-muted sm:flex-row sm:gap-6">
            <a
              href="https://www.linkedin.com/in/ashanveymont"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-300 hover:text-ink"
            >
              linkedin.com/in/ashanveymont
            </a>
            <span className="hidden sm:inline">·</span>
            <a
              href="mailto:ashan@ashanveymont.com"
              className="transition-colors duration-300 hover:text-ink"
            >
              ashan@ashanveymont.com
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
