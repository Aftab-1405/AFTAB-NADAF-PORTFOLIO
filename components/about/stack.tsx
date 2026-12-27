import type { ReactNode } from "react";

const GROUPS = [
  {
    title: "Web and API testing",
    tools:
      "Burp Suite, OWASP ZAP, Postman, ffuf, Nuclei, Nikto, sqlmap, OpenAI Daybreak",
  },
  {
    title: "AI security",
    tools:
      "OWASP Top 10 for LLMs, prompt injection testing, RAG access controls, agent tool permissions",
  },
  {
    title: "Vulnerability management",
    tools: "Tenable.sc, NXAM, ServiceNow, CVE analysis, configuration scans",
  },
  {
    title: "AI development",
    tools: "LangGraph, LangChain, Amazon Bedrock, Qdrant, RAG, MCP",
  },
  {
    title: "Development",
    tools: "Python, Java, C++, SQL, FastAPI, PostgreSQL, MySQL, Git, GitHub",
  },
  {
    title: "Automation",
    tools: "pytest, Selenium, Power Automate",
  },
] as const;

export function Stack(): ReactNode {
  return (
    <section aria-labelledby="toolkit-heading">
      <h2 id="toolkit-heading" className="display text-[1.6rem] sm:text-[2rem]">
        What I work with
      </h2>
      <dl className="border-rule divide-rule mt-6 divide-y border-y">
        {GROUPS.map((group) => (
          <div
            key={group.title}
            className="grid gap-x-12 gap-y-1 py-5 md:grid-cols-[18rem_1fr]"
          >
            <dt className="text-[17px] font-semibold">{group.title}</dt>
            <dd className="text-body-copy text-[17px] leading-[1.55]">
              {group.tools}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
