import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const ventures = [
  {
    name: "BLACKCREST SCALING",
    category: "Revenue Infrastructure",
    copy: "Designing the systems that govern how founder-led companies generate, retain, and compound revenue. Architecture over tactics. Infrastructure over campaigns.",
    href: "https://blackcrestscaling.com",
    linkLabel: "Learn more",
    disabled: false,
  },
  {
    name: "SOVEREIGN CHESS SOCIETY",
    category: "Private Community · Dubai",
    copy: "An invitation-only private members network for founders, investors, and executives. Built around strategic thinking, long-term relationships, and the belief that your network is infrastructure.",
    href: "https://sovereignchesssociety.com",
    linkLabel: "Learn more",
    disabled: false,
  },
  {
    name: "THE VEYMONT FOUNDATION",
    category: "Philanthropy · In Development",
    copy: "A philanthropic institution committed to long-term initiatives in education, healthcare, and nutrition. Business creates resources. Institutions create legacy.",
    href: "#",
    linkLabel: "Coming Soon",
    disabled: true,
  },
];

export default function Ventures() {
  return (
    <section id="ventures" className="bg-bg px-6 py-28 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel>Ventures</SectionLabel>
          <h2 className="font-serif text-[40px] text-ink">
            Three Pillars. One Philosophy.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-1 lg:grid-cols-3">
          {ventures.map((v, i) => (
            <Reveal key={v.name} delay={i * 0.1}>
              <div className="group flex h-full flex-col border border-rule bg-bg-secondary p-7 transition-colors duration-300 hover:border-accent">
                <div className="mb-6 h-px w-10 bg-accent" />
                <h3 className="text-base font-semibold text-ink">{v.name}</h3>
                <p className="label-text mt-2 text-muted">{v.category}</p>
                <p className="mt-5 flex-1 text-sm leading-relaxed text-muted">
                  {v.copy}
                </p>
                {v.disabled ? (
                  <span className="mt-7 text-sm text-muted">
                    {v.linkLabel}
                  </span>
                ) : (
                  <a
                    href={v.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 text-sm text-muted transition-colors duration-300 group-hover:text-accent"
                  >
                    {v.linkLabel} →
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
