// A short length of the woven border. Pass width via className (e.g. max-w-[220px]).
export default function SectionDivider({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`band-h h-4 w-full ${className}`} />;
}
