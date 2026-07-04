export default function SectionKicker({ n, label }: { n: string; label: string }) {
  return (
    <div className="mb-10 flex items-baseline gap-4">
      <span className="numeral font-display text-sm text-signal">{n}</span>
      <span className="text-xs uppercase tracking-[0.25em] text-mute/70">{label}</span>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}
