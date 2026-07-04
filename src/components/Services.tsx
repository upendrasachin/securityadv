import SectionKicker from "./SectionKicker";

const phases = [
  { n: "01", title: "Assess & Review", copy: "Where you actually stand, today." },
  { n: "02", title: "Design", copy: "A program sized to your stage, not a template." },
  { n: "03", title: "Plan", copy: "A roadmap your engineers can execute this quarter." },
  { n: "04", title: "Implement", copy: "We build it with you, then measure what stuck." },
];

export default function Services() {
  return (
    <section id="method" className="border-b border-line bg-panel/40">
      <div className="mx-auto max-w-content px-6 py-24 md:py-28">
        <SectionKicker n="03" label="Method" />

        <h2 className="max-w-xl font-display text-3xl leading-tight text-bone md:text-4xl">
          One engagement, run on a loop.
        </h2>

        <div className="mt-14 divide-y divide-line border-t border-line">
          {phases.map((phase) => (
            <div
              key={phase.n}
              className="grid grid-cols-[2.5rem_1fr] items-baseline gap-x-6 gap-y-1 py-6 md:grid-cols-[2.5rem_12rem_1fr]"
            >
              <span className="numeral font-display text-sm text-signal">{phase.n}</span>
              <h3 className="font-display text-lg text-bone">{phase.title}</h3>
              <p className="col-span-2 text-sm leading-relaxed text-mute md:col-span-1">
                {phase.copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
