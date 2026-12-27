import type { ReactNode } from "react";

type ToolGroup = {
  title: string;
  description: string;
  tools: readonly string[];
};

const GROUPS: readonly ToolGroup[] = [
  {
    title: "AI applications",
    description:
      "Orchestrating tool calls and controlling access to retrieved data.",
    tools: [
      "LangGraph",
      "LangChain",
      "Amazon Bedrock",
      "Qdrant",
      "FastAPI",
      "RAG",
      "MCP",
    ],
  },
  {
    title: "Web and API testing",
    description: "Inspecting HTTP traffic and testing application behavior.",
    tools: [
      "Burp Suite",
      "OWASP ZAP",
      "Postman",
      "ffuf",
      "Nuclei",
      "Nikto",
      "sqlmap",
    ],
  },
  {
    title: "Security reviews",
    description:
      "Tracking findings at work and scanning personal code with Daybreak.",
    tools: ["Tenable.sc", "NXAM", "ServiceNow", "OpenAI Daybreak"],
  },
  {
    title: "Development and testing",
    description: "Building APIs, querying databases and automating tests.",
    tools: [
      "Python",
      "Java",
      "C++",
      "SQL",
      "PostgreSQL",
      "MySQL",
      "Git",
      "GitHub",
      "pytest",
      "Selenium",
      "Power Automate",
    ],
  },
];

export function Stack(): ReactNode {
  return (
    <section className="flex flex-col gap-3" aria-labelledby="toolkit-heading">
      <div>
        <h2
          id="toolkit-heading"
          className="text-foreground text-[15px] font-semibold tracking-tight"
        >
          Technical toolkit
        </h2>
      </div>

      <div className="border-foreground/5 bg-foreground/[0.02] dark:bg-foreground/[0.05] grid gap-3 rounded-4xl border p-2 sm:grid-cols-2 sm:p-4">
        {GROUPS.map((group) => (
          <section
            key={group.title}
            className="border-foreground/5 bg-background rounded-3xl border p-4 sm:p-5"
          >
            <h3 className="text-foreground font-display text-[1.35rem] font-semibold tracking-tight">
              {group.title}
            </h3>
            <p className="text-muted-copy mt-1 min-h-10 text-[14px] leading-snug">
              {group.description}
            </p>
            <ul
              className="mt-4 flex flex-wrap gap-2"
              aria-label={`${group.title} tools`}
            >
              {group.tools.map((tool) => (
                <li
                  key={tool}
                  className="border-foreground/8 bg-foreground/[0.025] text-foreground/70 inline-flex items-center gap-2 rounded-xl border px-2.5 py-2 text-[12px] font-medium"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
