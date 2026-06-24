import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const focusAreas = ["Education", "Healthcare", "Nutrition", "Human Dignity"];

export default function Legacy() {
  return (
    <section className="bg-bg px-6 py-28 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionLabel>Legacy</SectionLabel>
            <h2 className="font-serif text-[38px] leading-tight text-ink">
              Building Beyond Business.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted">
              Through The Veymont Foundation, I am committed to creating
              long-term initiatives focused on education, healthcare, and
              nutrition. These aren&apos;t charitable gestures. They are
              designed interventions — systems built to produce generational
              impact.
            </p>
            <p className="mt-6 text-lg text-ink">
              Business creates resources. Institutions create legacy.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-rule bg-bg-secondary p-8">
              <h3 className="text-base font-semibold text-ink">
                THE VEYMONT FOUNDATION
              </h3>
              <span className="label-text mt-4 inline-block rounded-full bg-rule px-3 py-1 text-muted">
                In Development
              </span>
              <div className="mt-8 divide-y divide-rule border-t border-rule">
                {focusAreas.map((area) => (
                  <div key={area} className="py-4 text-sm text-muted">
                    {area}
                  </div>
                ))}
              </div>
              <p className="mt-8 text-sm text-muted">
                theveymontfoundation.org
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
