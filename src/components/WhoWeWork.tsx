import SectionKicker from "./SectionKicker";

const fitYes = [
  "Seed through Series C, handling sensitive data",
  "Facing SOC 2, ISO 27001, or enterprise security reviews",
  "Want one accountable partner, not a rotating cast of vendors",
];

const fitNo = [
  "Looking for a single point-in-time pentest",
  "Not ready to give a partner real access and real say",
];

export default function WhoWeWork() {
  return (
    <section id="fit" className="border-b border-line">
      <div className="mx-auto max-w-content px-6 py-24 md:py-28">
        <SectionKicker n="05" label="Who We Work With" />

        <h2 className="max-w-xl font-display text-3xl leading-tight text-bone md:text-4xl">
          A handful of clients, by design.
        </h2>

        <div className="mt-14 grid gap-12 md:grid-cols-2">
          <div className="border-l border-signal/60 pl-6">
            <h3 className="font-display text-lg text-bone">Good fit</h3>
            <ul className="mt-6 space-y-4">
              {fitYes.map((item) => (
                <li key={item} className="text-sm leading-relaxed text-mute">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-l border-line pl-6">
            <h3 className="font-display text-lg text-bone">Not a fit</h3>
            <ul className="mt-6 space-y-4">
              {fitNo.map((item) => (
                <li key={item} className="text-sm leading-relaxed text-mute/70">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
