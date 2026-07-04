import SectionKicker from "./SectionKicker";

const team = [
  {
    name: "[Partner Name]",
    role: "Offensive Security & Red Team",
    bio: "Previously led red team operations at [Company]. Speaker at DEF CON and Black Hat. OSCE3, CISSP.",
  },
  {
    name: "[Partner Name]",
    role: "Cloud & Infrastructure Security",
    bio: "Built the security function at [Company] from seed through IPO. Contributor to the CIS AWS Benchmark. AWS Security Specialty.",
  },
  {
    name: "[Partner Name]",
    role: "Governance, Risk & Compliance",
    bio: "Led SOC 2 and ISO 27001 programs for 20+ venture-backed companies. Former auditor at [Big Four Firm]. CISA, CISSP.",
  },
  {
    name: "[Partner Name]",
    role: "Application Security",
    bio: "Discovered and disclosed CVEs in [Notable Open-Source Project]. Former principal engineer at [Company]. OSCP.",
  },
  {
    name: "[Partner Name]",
    role: "Incident Response & Threat Detection",
    bio: "Ran incident response at [Company] through two public breach disclosures. GCFA, GREM.",
  },
  {
    name: "[Partner Name]",
    role: "Security Engineering & Product",
    bio: "Shipped security tooling used by engineering teams at [Company]. Regular contributor to OWASP.",
  },
];

const recognized = ["DEF CON", "Black Hat", "RSA Conference", "SANS", "OWASP"];

export default function Team() {
  return (
    <section id="team" className="border-b border-line">
      <div className="mx-auto max-w-content px-6 py-24 md:py-28">
        <SectionKicker n="01" label="Team" />

        <h2 className="max-w-xl font-display text-3xl leading-tight text-bone md:text-4xl">
          Every client works with a founding partner. No hand-offs.
        </h2>

        <div className="mt-16 divide-y divide-line border-t border-line">
          {team.map((member, i) => (
            <div
              key={member.name}
              className="grid gap-2 py-7 md:grid-cols-12 md:items-baseline md:gap-6"
            >
              <span className="numeral font-display text-sm text-signal md:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="md:col-span-4">
                <h3 className="font-display text-lg text-bone">{member.name}</h3>
                <p className="mt-1 text-sm text-mute/80">{member.role}</p>
              </div>
              <p className="md:col-span-7 text-sm leading-relaxed text-mute">{member.bio}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line pt-8">
          <p className="text-xs uppercase tracking-[0.2em] text-mute/60">Recognized at</p>
          {recognized.map((name, i) => (
            <span key={name} className="flex items-center gap-3">
              {i > 0 && <span className="text-mute/30">·</span>}
              <span className="text-xs uppercase tracking-wider text-mute/60">{name}</span>
            </span>
          ))}
        </div>

        <p className="mt-8 text-xs text-mute/50">
          Placeholder names and affiliations — swap in real credentials before publishing.
        </p>
      </div>
    </section>
  );
}
