import { ContactCard } from "@/components/contact/contact-card";
import { AccessGates } from "@/components/moonlit/access-gates";
import { MOONLIT_REPO } from "@/lib/links";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Moonlit Security Case Study",
  description:
    "How Aftab Nadaf built Moonlit, an AI database agent, then tested its web, API, source code and AI layers, with fixed findings and their regression tests.",
  path: "/projects/moonlit",
});

const TEST_DIR = `${MOONLIT_REPO}/blob/main/back-end/tests`;

const SCOPE = [
  {
    layer: "Web and API",
    detail: "Sign-in, sessions, CSRF, ownership checks and request limits.",
  },
  {
    layer: "Source code",
    detail:
      "Code review with OpenAI Daybreak to surface code-level vulnerabilities.",
  },
  {
    layer: "AI agent",
    detail:
      "Direct and indirect prompt injection, cross-user RAG leakage and tool misuse.",
  },
] as const;

const FINDINGS = [
  {
    title: "A rejected session could still get in",
    problem:
      "With the debug bypass on, an expired, invalid or revoked session cookie fell back to the development identity instead of being refused.",
    fix: "The bypass now needs the cookie to be absent. Any cookie that is presented and rejected gets a 401.",
    test: "test_authentication_boundary.py",
    passed: 27,
  },
  {
    title: "A SELECT could do more than read",
    problem:
      "A query can start with SELECT and still call a function that has side effects. Checking the first keyword wasn’t enough.",
    fix: "Each database dialect now has a function policy. Dangerous and unknown functions are refused.",
    test: "test_sql_function_policy.py",
    passed: 112,
  },
  {
    title: "A database name could pose as a system instruction",
    problem:
      "Names chosen by a user went into the prompt unescaped, so a crafted name could close the trusted block and add its own instructions.",
    fix: "Session values are escaped before they enter the prompt, so they stay data.",
    test: "test_prompt_boundary.py",
    passed: 1,
  },
  {
    title: "Any signed-in user could pick any model",
    problem:
      "The API accepted arbitrary Amazon Bedrock model IDs from the client.",
    fix: "Models come from an allowlist, checked before any model or quota work starts.",
    test: "test_model_authorization.py",
    passed: 8,
  },
  {
    title: "Oversized requests were read before they were refused",
    problem:
      "The size limit ran after the server had already buffered and parsed the whole body.",
    fix: "Raw body and frame limits now apply before parsing, including for chunked and mislabelled requests.",
    test: "test_request_boundary.py",
    passed: 15,
  },
] as const;

export default function MoonlitCaseStudy(): ReactNode {
  return (
    <>
      <main id="main-content">
        <header className="mx-auto w-full max-w-280 px-5 pt-14 pb-12 sm:px-8 sm:pt-20 sm:pb-16">
          <h1 className="display max-w-[18ch] text-[2.6rem] sm:text-[3.4rem] lg:text-[4rem]">
            I built Moonlit, then tried to break it.
          </h1>
          <div className="text-body-copy mt-6 max-w-[62ch] space-y-4 text-[18px] leading-[1.6]">
            <p>
              Moonlit is a web app where you ask questions about a database in
              plain language. A LangGraph agent running on Amazon Bedrock writes
              the SQL, runs it and explains the result. I built all of it: the
              React front end, the FastAPI back end and the agent.
            </p>
            <p>
              An agent that can query someone&rsquo;s database is worth
              attacking, so I ran a VA/PT on it.
            </p>
          </div>
          <a
            href={MOONLIT_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring text-link mt-5 inline-block py-1 text-[16px]"
          >
            View the code on GitHub
          </a>
        </header>

        <section
          aria-labelledby="scope-heading"
          className="mx-auto w-full max-w-280 px-5 pb-14 sm:px-8 sm:pb-20"
        >
          <h2
            id="scope-heading"
            className="display text-[1.6rem] sm:text-[2rem]"
          >
            What I tested
          </h2>
          <dl className="border-rule divide-rule mt-6 divide-y border-y">
            {SCOPE.map((item) => (
              <div
                key={item.layer}
                className="grid gap-x-8 gap-y-1 py-5 md:grid-cols-[15rem_1fr]"
              >
                <dt className="text-[18px] font-semibold">{item.layer}</dt>
                <dd className="text-body-copy text-[17px] leading-[1.55]">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          aria-labelledby="gates-heading"
          className="mx-auto w-full max-w-280 px-5 pb-14 sm:px-8 sm:pb-20"
        >
          <h2
            id="gates-heading"
            className="display text-[1.6rem] sm:text-[2rem]"
          >
            How a request gets through
          </h2>
          <p className="text-body-copy mt-3 mb-7 max-w-[62ch] text-[17px] leading-[1.6]">
            I treat the agent as untrusted. It can propose a query, but the
            application decides whether that query runs.
          </p>
          <AccessGates />
          <p className="text-muted-copy mt-3 text-[14px]">
            A simplified model of three of Moonlit&rsquo;s checks. It runs in
            this page and doesn&rsquo;t contact the real app.
          </p>
        </section>

        <section
          aria-labelledby="findings-heading"
          className="mx-auto w-full max-w-280 px-5 pb-8 sm:px-8"
        >
          <h2
            id="findings-heading"
            className="display text-[1.6rem] sm:text-[2rem]"
          >
            Found, fixed and covered by tests
          </h2>
          <p className="text-body-copy mt-3 max-w-[62ch] text-[17px] leading-[1.6]">
            Five of the problems I fixed. Each one now has regression tests you
            can read. All of them passed on 27 December 2026.
          </p>
          <ul className="mt-8">
            {FINDINGS.map((finding) => (
              <li
                key={finding.title}
                className="border-rule grid gap-x-12 gap-y-4 border-t py-8 md:grid-cols-[1fr_1.35fr]"
              >
                <div>
                  <h3 className="max-w-[24ch] text-[1.3rem] leading-[1.25] font-semibold tracking-tight text-balance">
                    {finding.title}
                  </h3>
                  <a
                    href={`${TEST_DIR}/${finding.test}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring text-link mt-3 inline-block py-1 text-[15px]"
                  >
                    {finding.passed === 1
                      ? "1 test passes"
                      : `${finding.passed} tests pass`}
                  </a>
                </div>
                <div className="max-w-[62ch] space-y-3 text-[17px] leading-[1.6]">
                  <p className="text-body-copy">{finding.problem}</p>
                  <p>
                    <strong className="text-allow font-semibold">Fix:</strong>{" "}
                    {finding.fix}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <p className="border-rule text-body-copy max-w-none border-t pt-7 text-[17px] leading-[1.6]">
            I publish a finding only after it&rsquo;s fixed. These tests cover
            the application code; they don&rsquo;t certify a live deployment.
          </p>
        </section>
      </main>
      <ContactCard />
    </>
  );
}
