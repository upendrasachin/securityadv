import SectionKicker from "./SectionKicker";

const commitments = [
  { title: "No hand-offs", copy: "The same partner from day one to year three." },
  { title: "No shelfware", copy: "Findings get implemented, not filed away." },
  { title: "No guessing", copy: "The roadmap is revisited every quarter." },
];

export default function Approach() {
  return (
    <section id="approach" className="border-b border-line">
      <div className="mx-auto max-w-content px-6 py-24 md:py-28">
        <SectionKicker n="02" label="Partnership" />

        <div className="grid gap-10 md:grid-cols-12">
          <h2 className="md:col-span-7 font-display text-3xl leading-tight text-bone md:text-4xl">
            Your security partner — not your one-time auditor.
          </h2>
          <p className="md:col-span-5 self-end text-base leading-relaxed text-mute">
            Startups rarely get breached because they skipped an audit. They get breached
            because no one owned security after the audit ended. We stay.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 divide-y divide-line border-t border-line md:grid-cols-3 md:divide-x md:divide-y-0">
          {commitments.map((c) => (
            <div key={c.title} className="py-6 first:pt-0 md:px-8 md:py-8 md:first:pl-0">
              <h3 className="font-display text-lg text-bone">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{c.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
