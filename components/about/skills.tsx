import type { ReactNode } from "react";

type Responsibility = {
  title: string;
  description: string;
};

const RESPONSIBILITIES: Responsibility[] = [
  {
    title: "Test Automation Architecture",
    description:
      "Design and maintain scalable Page Object Model (POM) frameworks using Selenium, Playwright, and Pytest with parallel execution.",
  },
  {
    title: "REST API Testing & Validation",
    description:
      "Validate backend services, JSON schema compliance, response codes, and payload data using Postman and Python Requests.",
  },
  {
    title: "E2E & Functional Testing",
    description:
      "Build regression and smoke test suites for complex banking workflows including payment channels, maker-checker rules, and UAT.",
  },
  {
    title: "Data Integrity & SQL Validation",
    description:
      "Execute database queries and verification scripts to validate transaction states, record persistence, and backend data integrity.",
  },
  {
    title: "Defect Triage & Agile Quality",
    description:
      "Lead bug tracking, root-cause analysis, and defect lifecycle management in Jira while collaborating closely with dev teams.",
  },
];

export function Skills(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        What I do
      </h3>
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative rounded-4xl border p-2 sm:p-4">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {RESPONSIBILITIES.map((item) => (
            <div
              key={item.title}
              className="bg-background border-foreground/5 flex flex-col gap-1.5 rounded-3xl border p-4"
            >
              <h4 className="text-foreground text-[15px] font-semibold tracking-tight">
                {item.title}
              </h4>
              <p className="text-foreground/65 text-[13.5px] leading-snug tracking-tight">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
