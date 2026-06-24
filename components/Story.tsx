import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

export default function Story() {
  return (
    <section className="bg-bg-secondary px-6 py-28 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionLabel>Why I Build</SectionLabel>
              <h2 className="font-serif text-[40px] leading-tight text-ink">
                Built Far From the Playbook.
              </h2>
            </div>
          </Reveal>

          <div className="space-y-6">
            <Reveal>
              <p className="text-base leading-[1.8] text-muted">
                I didn&apos;t build this thinking in the traditional centers
                of commerce. I built this in Sri Lanka — far from those
                centers, rooted in Ratnapura — which meant I couldn&apos;t
                rely on established networks or conventional playbooks. I had
                to build from first principles.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base leading-[1.8] text-muted">
                I spent years studying chess — not as recreation, but as a
                discipline in decision-making. The game taught me that
                position determines outcome long before the decisive move
                arrives. The strongest players don&apos;t react to the board.
                They shape it.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-base leading-[1.8] text-muted">
                That perspective migrated from the board to every system
                I&apos;ve built since. Today I build at three layers —
                revenue infrastructure, private community, and philanthropy —
                all connected by a single belief: systems determine outcomes.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-20 max-w-lg text-center">
            <div className="mx-auto h-px w-full bg-rule" />
            <p className="my-8 font-serif text-[22px] italic text-ink">
              &ldquo;I don&apos;t build for trends. I build for
              durability.&rdquo;
            </p>
            <div className="mx-auto h-px w-full bg-rule" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
