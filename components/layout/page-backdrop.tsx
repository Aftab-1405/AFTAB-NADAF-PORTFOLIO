import type { ReactNode } from "react";

export function PageBackdrop(): ReactNode {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-225 overflow-hidden"
    >
      <div className="technical-grid absolute inset-0 opacity-45" />
      <div className="bg-accent/14 dark:bg-accent/10 absolute -top-60 left-1/2 h-180 w-180 -translate-x-1/2 rounded-full blur-3xl" />
      <div className="absolute inset-x-0 top-0 h-150 bg-[radial-gradient(ellipse_at_top,transparent_10%,var(--background)_72%)]" />
    </div>
  );
}
