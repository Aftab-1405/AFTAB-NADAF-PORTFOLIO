import { ContactCard } from "@/components/contact/contact-card";
import { createMetadata } from "@/lib/metadata";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "NopCommerce Automation Case Study",
  description:
    "How Aftab Nadaf structured a Selenium and pytest UI automation framework with POM, data-driven testing, parallel execution, and actionable failure reports.",
  path: "/projects/nopcommerce-automation",
});

const ARCHITECTURE = [
  [
    "01",
    "Test data",
    "Excel datasets keep scenarios separate from test logic.",
  ],
  [
    "02",
    "pytest suite",
    "Fixtures, markers, and assertions coordinate execution.",
  ],
  [
    "03",
    "Page objects",
    "Selectors and browser actions live behind reusable interfaces.",
  ],
  ["04", "Selenium", "The browser layer runs workflows against NopCommerce."],
  [
    "05",
    "Failure output",
    "Logs, screenshots, and HTML reports make failures diagnosable.",
  ],
] as const;

const DECISIONS = [
  {
    title: "Readable test intent",
    body: "Tests describe business workflows while page-specific selectors and actions stay inside Page Objects.",
  },
  {
    title: "Data without duplication",
    body: "Excel-backed data-driven testing expands scenario coverage without repeating the test implementation.",
  },
  {
    title: "Useful failure evidence",
    body: "Structured logs, automatic screenshots, and self-contained HTML reports reduce the time spent reproducing a failure.",
  },
  {
    title: "Faster feedback",
    body: "pytest execution is designed to run in parallel so the suite can grow without forcing feedback time to grow at the same rate.",
  },
] as const;

export default function NopCommerceAutomationCaseStudy(): ReactNode {
  return (
    <>
      <main id="main-content">
        <article>
          <header className="mx-auto w-full max-w-280 px-5 pt-14 pb-10 sm:px-8 sm:pt-16 sm:pb-20">
            <Link
              href="/projects"
              className="focus-ring text-muted-copy hover:text-accent inline-flex items-center gap-2 rounded-lg text-sm font-medium transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All projects
            </Link>

            <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16">
              <div>
                <h1 className="text-foreground display mt-4 max-w-[14ch] text-[2.6rem] sm:text-[3.4rem]">
                  NopCommerce Automation
                </h1>
              </div>
              <div>
                <p className="text-body-copy max-w-[44ch] text-[19px] leading-[1.55] tracking-tight sm:text-[22px]">
                  A Selenium and pytest framework designed around maintainable
                  tests, parallel execution, and evidence that helps diagnose
                  failures quickly.
                </p>
                <a
                  href="https://github.com/Aftab-1405/pytest-selenium-automation-framework"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring bg-accent text-accent-foreground mt-6 inline-flex h-11 items-center gap-2 rounded-lg px-5 text-[16px] font-medium transition-opacity hover:opacity-90"
                >
                  View repository
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </header>

          <section
            className="mx-auto grid w-full max-w-280 gap-10 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[0.72fr_1.28fr] md:gap-16"
            aria-labelledby="challenge-heading"
          >
            <div>
              <h2
                id="challenge-heading"
                className="text-foreground display mt-3 text-[1.6rem] sm:text-[2rem]"
              >
                Coverage is only useful when the suite stays understandable.
              </h2>
            </div>
            <div className="text-body-copy space-y-5 text-[17px] leading-[1.7] tracking-tight">
              <p>
                Admin workflows accumulate selectors, test data, setup steps,
                and assertions quickly. If those concerns live together, every
                product change makes the suite harder to update and every
                failure harder to read.
              </p>
              <p>
                The goal was to build a framework where test intent remains
                clear, page behavior is reusable, data can expand independently,
                and each failed run leaves enough evidence to investigate
                without starting over.
              </p>
            </div>
          </section>

          <section
            className="mx-auto w-full max-w-280 px-5 pb-16 sm:px-8 sm:pb-24"
            aria-labelledby="architecture-heading"
          >
            <div className="border-rule bg-foreground/[0.025] dark:bg-foreground/[0.04] rounded-xl border p-3 sm:p-5">
              <div className="p-4 sm:p-6">
                <h2
                  id="architecture-heading"
                  className="text-foreground display mt-3 text-[1.6rem] sm:text-[2rem]"
                >
                  A clear path from scenario to evidence.
                </h2>
              </div>
              <ol className="border-rule bg-rule grid gap-px overflow-hidden rounded-xl border sm:grid-cols-2 xl:grid-cols-5">
                {ARCHITECTURE.map(([number, title, body]) => (
                  <li
                    key={number}
                    className="bg-background p-5 sm:p-6 sm:last:col-span-2 xl:last:col-span-1"
                  >
                    <span className="text-accent font-mono text-[11px]">
                      {number}
                    </span>
                    <h3 className="text-foreground mt-5 text-[1.35rem] font-semibold tracking-tight">
                      {title}
                    </h3>
                    <p className="text-muted-copy mt-2 text-[16px] leading-[1.55]">
                      {body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section
            className="mx-auto w-full max-w-280 px-5 pb-20 sm:px-8 sm:pb-28"
            aria-labelledby="decisions-heading"
          >
            <div className="grid gap-10 md:grid-cols-[0.72fr_1.28fr] md:gap-16">
              <div>
                <h2
                  id="decisions-heading"
                  className="text-foreground display mt-3 text-[1.6rem] sm:text-[2rem]"
                >
                  Designed for the person maintaining it next.
                </h2>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {DECISIONS.map((decision) => (
                  <li
                    key={decision.title}
                    className="border-rule bg-background rounded-xl border p-5"
                  >
                    <CheckCircle2
                      className="text-accent h-5 w-5"
                      aria-hidden="true"
                    />
                    <h3 className="text-foreground mt-5 text-[16px] font-semibold tracking-tight">
                      {decision.title}
                    </h3>
                    <p className="text-muted-copy mt-2 text-[16px] leading-[1.55]">
                      {decision.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </article>
      </main>
      <ContactCard />
    </>
  );
}
