export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div className="blueprint-bg pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-content px-6 pb-24 pt-24 md:pb-32 md:pt-32">
        <p className="mb-7 text-xs uppercase tracking-[0.3em] text-signal">
          A Boutique Security Advisory
        </p>
        <h1 className="max-w-2xl font-display text-4xl leading-[1.15] text-bone text-balance md:text-[3.2rem] md:leading-[1.12]">
          You&apos;ll pass the audit. The real question is what happens after.
        </h1>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-mute md:text-lg">
          Most startups treat security as a milestone — something to clear before a raise or
          an enterprise deal. We work differently: a small team assesses where you stand,
          designs and builds the program with you, and stays on to run it as the company
          changes underneath it.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-5">
          <a
            href="#contact"
            className="border border-signal bg-signal px-6 py-3 text-sm font-medium tracking-wide text-ink transition hover:bg-transparent hover:text-signal"
          >
            Talk to a Partner
          </a>
          <a
            href="#team"
            className="text-sm text-bone underline decoration-line underline-offset-8 transition hover:decoration-signal"
          >
            Meet the team
          </a>
        </div>
        <p className="mt-14 max-w-xl text-sm text-mute/70">
          New clients typically come through an introduction, and every conversation starts
          in confidence.
        </p>
      </div>
    </section>
  );
}
