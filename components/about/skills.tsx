import type { ReactNode } from "react";

type Responsibility = {
  title: string;
  description: string;
};

const RESPONSIBILITIES: Responsibility[] = [
  {
    title: "AI agent security",
    description:
      "I test Moonlit for prompt injection, restrict SQL tools to read-only access and scope retrieval to the current user and conversation.",
  },
  {
    title: "Web and API security",
    description:
      "I review source code and check authentication, authorization, input validation and CSRF protection in my personal projects.",
  },
  {
    title: "Vulnerability management",
    description:
      "I schedule scans in Tenable.sc, investigate CVEs and track remediation in NXAM and ServiceNow.",
  },
  {
    title: "Configuration assessment",
    description:
      "I automate evidence checks in Python and separate submission, checking and review through role-based access controls.",
  },
  {
    title: "Security regression testing",
    description:
      "I write repeatable checks for security controls. One Moonlit test verifies that session data is escaped before it enters a prompt.",
  },
];

export function Skills(): ReactNode {
  return (
    <section
      className="flex flex-col gap-3"
      aria-labelledby="capabilities-heading"
    >
      <h2
        id="capabilities-heading"
        className="text-foreground text-[15px] font-semibold tracking-tight"
      >
        Core capabilities
      </h2>
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative rounded-4xl border p-2 sm:p-4">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {RESPONSIBILITIES.map((item, index) => (
            <div
              key={item.title}
              className="bg-background border-foreground/5 flex flex-col gap-1.5 rounded-3xl border p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-accent font-mono text-[10px]">
                  0{index + 1}
                </span>
                <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
                  {item.title}
                </h3>
              </div>
              <p className="text-body-copy text-[14px] leading-snug tracking-tight">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
