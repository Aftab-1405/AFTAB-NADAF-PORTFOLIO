import type { ReactNode } from "react";

const ROWS = [
  {
    requirement: "Passwords must have at least 14 characters",
    evidence: "min_length = 14",
    verdict: "Compliant",
    color: "text-allow",
  },
  {
    requirement: "Root login over SSH must be disabled",
    evidence: "PermitRootLogin yes",
    verdict: "Non-Compliant",
    color: "text-deny",
  },
  {
    requirement: "Audit logs must be kept for 90 days",
    evidence: "Screenshot too blurred to read",
    verdict: "Manual Review",
    color: "text-accent",
  },
] as const;

export function Verdicts(): ReactNode {
  return (
    <figure>
      <div className="bg-surface border-rule overflow-hidden rounded-4xl border shadow-sm">
        <ul className="divide-rule divide-y">
          {ROWS.map((row) => (
            <li
              key={row.requirement}
              className="grid gap-x-5 gap-y-1 p-5 sm:grid-cols-[1fr_auto] sm:items-center"
            >
              <div>
                <p className="text-[16px] leading-snug font-medium">
                  {row.requirement}
                </p>
                <p className="text-muted-copy mt-1 font-mono text-[14px]">
                  {row.evidence}
                </p>
              </div>
              <p className={`text-[15px] font-semibold ${row.color}`}>
                {row.verdict}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="text-muted-copy mt-3 text-[14px]">
        Made-up controls, to show the three outcomes. Not client data.
      </figcaption>
    </figure>
  );
}
