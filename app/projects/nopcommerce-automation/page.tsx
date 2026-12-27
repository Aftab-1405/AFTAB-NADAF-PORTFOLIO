import { ContactCard } from "@/components/contact/contact-card";
import { createMetadata } from "@/lib/metadata";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "NopCommerce Automation Case Study",
  description:
    "How Aftab Nadaf structured a Selenium and pytest UI automation framework with POM, data-driven testing, parallel execution, and actionable failure reports.",
  path: "/projects/nopcommerce-automation",
  image: "/images/projects/pytest-selenium-pom-project.webp",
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
    <main id="main-content" className="flex flex-1 flex-col">
      <article>
        <header className="mx-auto w-full max-w-275 px-6 pt-32 pb-14 sm:px-10 sm:pt-40 sm:pb-20">
          <Link
            href="/projects"
            className="focus-ring text-muted-copy hover:text-accent inline-flex items-center gap-2 rounded-lg text-sm font-medium transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All projects
          </Link>

          <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16">
            <div>
              <p className="text-accent font-mono text-[12px] font-semibold tracking-[0.18em] uppercase">
                Case study · Test automation
              </p>
              <h1 className="text-foreground font-display mt-4 max-w-[11ch] text-[3.15rem] leading-[0.98] font-medium tracking-[-0.04em] sm:text-[4rem] lg:text-[4.65rem]">
                NopCommerce Automation.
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
                className="focus-ring bg-foreground text-background mt-6 inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-medium transition-transform hover:-translate-y-0.5 motion-reduce:transform-none"
              >
                View repository
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="border-foreground/8 relative mt-12 aspect-[3/2] overflow-hidden rounded-4xl border bg-[#02040d] p-2 shadow-sm sm:mt-16">
            <div className="relative h-full w-full overflow-hidden rounded-[1.6rem]">
              <Image
                src="/images/projects/pytest-selenium-pom-project.webp"
                alt="NopCommerce hybrid automation framework project cover"
                fill
                priority
                sizes="(max-width: 1150px) 100vw, 1100px"
                className="object-contain"
              />
            </div>
          </div>
        </header>

        <section
          className="mx-auto grid w-full max-w-225 gap-10 px-6 py-16 sm:px-10 sm:py-24 md:grid-cols-[0.72fr_1.28fr] md:gap-16"
          aria-labelledby="challenge-heading"
        >
          <div>
            <p className="text-accent font-mono text-[11px] font-semibold tracking-[0.18em] uppercase">
              01 · Challenge
            </p>
            <h2
              id="challenge-heading"
              className="text-foreground font-display mt-3 text-[2.25rem] leading-none font-semibold tracking-[-0.04em]"
            >
              Coverage is only useful when the suite stays understandable.
            </h2>
          </div>
          <div className="text-body-copy space-y-5 text-[17px] leading-[1.7] tracking-tight">
            <p>
              Admin workflows accumulate selectors, test data, setup steps, and
              assertions quickly. If those concerns live together, every product
              change makes the suite harder to update and every failure harder
              to read.
            </p>
            <p>
              The goal was to build a framework where test intent remains clear,
              page behavior is reusable, data can expand independently, and each
              failed run leaves enough evidence to investigate without starting
              over.
            </p>
          </div>
        </section>

        <section
          className="mx-auto w-full max-w-225 px-6 pb-16 sm:px-10 sm:pb-24"
          aria-labelledby="architecture-heading"
        >
          <div className="border-foreground/8 bg-foreground/[0.025] dark:bg-foreground/[0.04] rounded-4xl border p-3 sm:p-5">
            <div className="p-4 sm:p-6">
              <p className="text-accent font-mono text-[11px] font-semibold tracking-[0.18em] uppercase">
                02 · Architecture
              </p>
              <h2
                id="architecture-heading"
                className="text-foreground font-display mt-3 text-[2.25rem] leading-none font-semibold tracking-[-0.04em]"
              >
                A clear path from scenario to evidence.
              </h2>
            </div>
            <ol className="border-foreground/8 bg-foreground/8 grid gap-px overflow-hidden rounded-3xl border sm:grid-cols-2 xl:grid-cols-5">
              {ARCHITECTURE.map(([number, title, body]) => (
                <li
                  key={number}
                  className="bg-background p-5 sm:p-6 sm:last:col-span-2 xl:last:col-span-1"
                >
                  <span className="text-accent font-mono text-[11px]">
                    {number}
                  </span>
                  <h3 className="text-foreground font-display mt-5 text-[1.35rem] font-semibold tracking-tight">
                    {title}
                  </h3>
                  <p className="text-muted-copy mt-2 text-[14px] leading-relaxed">
                    {body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="mx-auto w-full max-w-225 px-6 pb-20 sm:px-10 sm:pb-28"
          aria-labelledby="decisions-heading"
        >
          <div className="grid gap-10 md:grid-cols-[0.72fr_1.28fr] md:gap-16">
            <div>
              <p className="text-accent font-mono text-[11px] font-semibold tracking-[0.18em] uppercase">
                03 · Decisions
              </p>
              <h2
                id="decisions-heading"
                className="text-foreground font-display mt-3 text-[2.25rem] leading-none font-semibold tracking-[-0.04em]"
              >
                Designed for the person maintaining it next.
              </h2>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {DECISIONS.map((decision) => (
                <li
                  key={decision.title}
                  className="border-foreground/8 bg-background rounded-3xl border p-5"
                >
                  <CheckCircle2
                    className="text-accent h-5 w-5"
                    aria-hidden="true"
                  />
                  <h3 className="text-foreground mt-5 text-[16px] font-semibold tracking-tight">
                    {decision.title}
                  </h3>
                  <p className="text-muted-copy mt-2 text-[14px] leading-relaxed">
                    {decision.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </article>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
