const links = [
  { href: "#team", label: "Team" },
  { href: "#approach", label: "Partnership" },
  { href: "#method", label: "Method" },
  { href: "#fit", label: "Who We Work With" },
];

function Mark() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="1"
        y="11"
        width="14.14"
        height="14.14"
        transform="rotate(-45 1 11)"
        stroke="#c9a15a"
        strokeWidth="1"
      />
      <line x1="3.5" y1="11" x2="18.5" y2="11" stroke="#c9a15a" strokeWidth="1" />
    </svg>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-5">
        <a href="#top" className="flex items-center gap-3">
          <Mark />
          <span className="flex flex-col leading-none">
            <span className="font-display text-base tracking-wide text-bone">MERIDIAN</span>
            <span className="mt-1 text-[10px] font-normal tracking-[0.2em] text-mute">
              SECURITY PARTNERS
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-mute transition hover:text-bone"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="border border-signal/50 px-5 py-2 text-sm text-signal transition hover:bg-signal hover:text-ink"
        >
          Start a Conversation
        </a>
      </div>
    </header>
  );
}
