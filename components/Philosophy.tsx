import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const lines = [
  "Businesses compound.",
  "Relationships compound.",
  "Communities compound.",
  "Impact compounds.",
];

export default function Philosophy() {
  return (
    <section className="relative overflow-hidden bg-bg px-6 py-28 sm:px-10 lg:px-16">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, rgba(37,99,235,0.04), transparent)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[680px] text-center">
        <Reveal>
          <SectionLabel>The Philosophy</SectionLabel>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="font-serif text-[52px] leading-tight text-ink">
            Everything meaningful compounds.
          </h2>
        </Reveal>

        <div className="mt-8 space-y-1">
          {lines.map((line, i) => (
            <Reveal key={line} delay={0.1 + i * 0.05}>
              <p className="text-base text-muted">{line}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <p className="mt-8 text-base leading-relaxed text-muted">
            My work is guided by the belief that outcomes are rarely
            accidental. They emerge from systems — designed intentionally and
            improved continuously. Across every venture, I focus on creating
            architectures capable of producing enduring value.
          </p>
        </Reveal>

        <Reveal delay={0.35}>
          <div className="mx-auto mt-12 max-w-xs">
            <div className="mx-auto h-px w-full bg-rule" />
            <p className="my-8 font-serif text-[24px] italic text-ink">
              &ldquo;Systems outlast tactics. Institutions outlast
              individuals.&rdquo;
            </p>
            <div className="mx-auto h-px w-full bg-rule" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
