type MarkProps = { size?: number; className?: string; title?: string };

/** The level mark: a ring with the lower segment filled, like a measured liquid line. */
export function Mark({ size = 22, className, title }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <path d="M3.35 19 A13 13 0 0 0 28.65 19 Z" fill="currentColor" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Mark size={22} />
      <span className="font-sans text-[1.2rem] font-medium leading-none tracking-[-0.035em]">
        plainform
      </span>
    </span>
  );
}
