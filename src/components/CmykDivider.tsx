/** 4px cyan / red / yellow / ink hairline used between dark and light sections. */
export function CmykDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`grid h-1 w-full grid-cols-4 ${className}`} aria-hidden="true">
      <div className="bg-cyan" />
      <div className="bg-brand" />
      <div className="bg-yellow" />
      <div className="bg-ink-black" />
    </div>
  );
}
