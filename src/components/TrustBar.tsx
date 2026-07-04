const stats = [
  { value: "< 10", label: "specialists — every engagement led by a founding partner" },
  { value: "50+", label: "years combined, across offense, cloud, and governance" },
  { value: "DEF CON · Black Hat · RSA", label: "where our research has been presented" },
  { value: "100%", label: "of engagements are ongoing partnerships, not audits" },
];

export default function TrustBar() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-content px-6 py-12">
        <div className="grid grid-cols-1 divide-y divide-line md:grid-cols-4 md:divide-x md:divide-y-0">
          {stats.map((stat) => (
            <div key={stat.label} className="py-6 first:pt-0 md:px-8 md:py-0 md:first:pl-0">
              <div className="numeral font-display text-lg leading-snug text-bone md:text-xl">
                {stat.value}
              </div>
              <div className="mt-2 text-sm leading-snug text-mute">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
