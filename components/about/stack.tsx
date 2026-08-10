import Image from "next/image";
import type { ReactNode } from "react";

type Tool = {
  label: string;
  icon: string;
};

type ToolGroup = {
  title: string;
  description: string;
  tools: readonly Tool[];
};

const GROUPS: readonly ToolGroup[] = [
  {
    title: "Automation & API",
    description: "Designing, executing, and diagnosing reliable test suites.",
    tools: [
      { label: "Selenium", icon: "/images/icons/selenium.svg" },
      { label: "Playwright", icon: "/images/icons/playwright.svg" },
      { label: "pytest", icon: "/images/icons/pytest.svg" },
      { label: "Postman", icon: "/images/icons/postman.svg" },
    ],
  },
  {
    title: "Languages & data",
    description: "Building frameworks and validating behavior below the UI.",
    tools: [
      { label: "Python", icon: "/images/icons/python.svg" },
      { label: "Java", icon: "/images/icons/java.svg" },
      { label: "MySQL", icon: "/images/icons/mysql.svg" },
      { label: "Linux", icon: "/images/icons/linux.svg" },
    ],
  },
  {
    title: "Delivery workflow",
    description: "Keeping quality visible throughout planning and delivery.",
    tools: [
      { label: "Git", icon: "/images/icons/git.svg" },
      { label: "GitHub", icon: "/images/icons/github.svg" },
      { label: "Jira", icon: "/images/icons/jira.svg" },
      { label: "Confluence", icon: "/images/icons/confluence.svg" },
    ],
  },
  {
    title: "AI-assisted engineering",
    description:
      "Using modern assistants thoughtfully to explore and iterate faster.",
    tools: [
      { label: "Claude Code", icon: "/images/icons/anthropic.svg" },
      { label: "Cursor", icon: "/images/icons/cursor.svg" },
      { label: "Codex", icon: "/images/icons/openai.svg" },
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
        <p className="text-muted-copy mt-1 text-[14px]">
          Grouped by how I use each tool—not just a logo wall.
        </p>
      </div>

      <div className="border-foreground/5 bg-foreground/[0.02] dark:bg-foreground/[0.05] grid gap-3 rounded-4xl border p-2 sm:grid-cols-2 sm:p-4">
        {GROUPS.map((group) => (
          <section
            key={group.title}
            className="border-foreground/5 bg-background rounded-3xl border p-4 sm:p-5"
          >
            <h3 className="text-foreground font-serif text-[1.35rem] font-semibold tracking-tight">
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
                  key={tool.label}
                  className="border-foreground/8 bg-foreground/[0.025] text-foreground/70 inline-flex items-center gap-2 rounded-xl border px-2.5 py-2 text-[12px] font-medium"
                >
                  <span
                    className="flex h-6 w-6 items-center justify-center rounded-lg bg-white ring-1 ring-black/5"
                    aria-hidden="true"
                  >
                    <Image
                      src={tool.icon}
                      alt=""
                      width={14}
                      height={14}
                      className="h-3.5 w-3.5 object-contain"
                    />
                  </span>
                  {tool.label}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
