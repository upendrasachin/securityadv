export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-content px-6 py-14">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div>
            <p className="font-display text-sm tracking-wide text-bone">MERIDIAN</p>
            <p className="mt-1 text-[10px] tracking-[0.2em] text-mute/60">
              SECURITY PARTNERS
            </p>
          </div>
          <div className="flex gap-8 text-xs text-mute/70">
            <a href="#top" className="transition hover:text-bone">
              Back to top
            </a>
            <a href="#contact" className="transition hover:text-bone">
              Contact
            </a>
          </div>
        </div>

        <p className="mt-10 max-w-2xl text-xs leading-relaxed text-mute/50">
          Meridian Security Partners is an independent security advisory. This site is
          informational and does not constitute an offer of services in jurisdictions where
          we are not authorized to practice.
        </p>

        <p className="mt-6 text-xs text-mute/50">
          © {new Date().getFullYear()} Meridian Security Partners. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
