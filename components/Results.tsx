import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const results = [
  {
    metric: "$1.5M+",
    label: "Brand Partnership Pipeline",
    context:
      "Generated in 22 days for a creator with zero active revenue — through strategic commercial positioning and outbound infrastructure.",
  },
  {
    metric: "1.2M+",
    label: "Organic Views",
    context:
      "390K+ reach (84.2% non-followers) achieved through a repositioning and content system built from scratch.",
  },
  {
    metric: "$2.5M+",
    label: "Closed & Generated",
    context:
      "Personal career total across five years — spanning consulting, systems architecture, and commercial infrastructure.",
  },
];

export default function Results() {
  return (
    <section className="bg-bg-secondary px-6 py-28 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel>Results</SectionLabel>
          <h2 className="font-serif text-[40px] text-ink">
            Proof of Infrastructure.
          </h2>
        </Reveal>

        <div className="mt-16 -mx-6 flex gap-5 overflow-x-auto px-6 sm:mx-0 sm:grid sm:grid-cols-1 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {results.map((r, i) => (
            <Reveal key={r.label} delay={i * 0.1}>
              <div className="min-w-[260px] border border-rule bg-bg p-7 sm:min-w-0">
                <p className="font-serif text-[64px] leading-none text-ink">
                  {r.metric}
                </p>
                <p className="label-text mt-4 text-muted">{r.label}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {r.context}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
