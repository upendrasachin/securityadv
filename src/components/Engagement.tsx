import SectionKicker from "./SectionKicker";

const steps = [
  { when: "Week 1", title: "Discovery", copy: "We learn your architecture and your stakes." },
  { when: "Weeks 2–6", title: "Assessment & Design", copy: "Roadmap agreed with your team." },
  { when: "Month 2 on", title: "Embedded Partnership", copy: "Weekly, monthly, quarterly — and on call." },
  { when: "Ongoing", title: "Evolve", copy: "The program grows as you raise and scale." },
];

export default function Engagement() {
  return (
    <section id="engagement" className="border-b border-line">
      <div className="mx-auto max-w-content px-6 py-24 md:py-28">
        <SectionKicker n="04" label="Rhythm" />

        <h2 className="max-w-xl font-display text-3xl leading-tight text-bone md:text-4xl">
          Not a drop-in. A rhythm.
        </h2>

        <div className="mt-14 grid gap-x-6 md:grid-cols-12">
          <div className="md:col-span-8 border-l border-line pl-8">
            {steps.map((step) => (
              <div key={step.title} className="relative pb-10 last:pb-0">
                <span className="absolute -left-[calc(2rem+3px)] top-1.5 h-[7px] w-[7px] bg-signal" />
                <p className="text-xs uppercase tracking-widest text-signal/80">{step.when}</p>
                <h3 className="mt-1 font-display text-lg text-bone">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-mute">{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
