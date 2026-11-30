import type { ReactNode } from "react";

function Corner({ className }: { className: string }) {
  return (
    <svg className={`corner ${className}`} viewBox="0 0 78 78" aria-hidden="true">
      <path d="M6 40C22 40 22 16 46 7" fill="none" stroke="currentColor" strokeWidth="1.15" />
      <path d="M6 54C28 52 30 22 58 8" fill="none" stroke="currentColor" strokeWidth="1.15" />
      <path d="M16 10c8 2 11 10 8 18" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M28 6c2 7 1 12-4 16" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="12" cy="12" r="1.7" fill="currentColor" />
    </svg>
  );
}

export function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`frame ${className}`}>
      <Corner className="c-tl" />
      <Corner className="c-tr" />
      <Corner className="c-bl" />
      <Corner className="c-br" />
      {children}
    </div>
  );
}
