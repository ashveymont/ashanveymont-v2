import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const tags = [
  "Systems Thinking",
  "Revenue Infrastructure",
  "Behavioral Psychology",
  "AI Leverage",
  "Leadership",
  "Long-Term Thinking",
  "Community Building",
  "Institution Building",
  "Decision Architecture",
  "Strategic Positioning",
];

const insights = [
  "Retention is a behavioral architecture problem, not a lifecycle marketing problem.",
  "The difference between a $10M company and a $100M company is rarely execution. It's architecture.",
  "Infrastructure determines ceiling. Execution determines speed.",
];

export default function Thinking() {
  return (
    <section id="thinking" className="bg-bg px-6 py-28 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel>Thinking</SectionLabel>
          <h2 className="font-serif text-[40px] text-ink">
            From the Architecture Layer.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="border border-rule px-4 py-3 text-center text-sm text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-10 text-sm text-muted">
            Essays, frameworks, and strategic thinking — published on
            LinkedIn.{" "}
            <a
              href="https://www.linkedin.com/in/ashanveymont"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent transition-opacity hover:opacity-80"
            >
              Follow on LinkedIn →
            </a>
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-1 lg:grid-cols-3">
          {insights.map((quote, i) => (
            <Reveal key={quote} delay={0.1 + i * 0.1}>
              <div className="h-full border border-rule bg-bg-secondary p-7">
                <p className="font-serif text-[20px] italic leading-snug text-ink">
                  &ldquo;{quote}&rdquo;
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
