import { ContactCard } from "@/components/contact/contact-card";
import { Projects } from "@/components/projects/projects";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Projects",
  description:
    "Automation frameworks, REST API test suites, and backend systems built by Aftab Nadaf — Python, Selenium, pytest, Playwright, FastAPI, Flask, Spring Boot.",
  path: "/projects",
});

export default function ProjectsPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-275 px-6 pt-36 pb-14 sm:px-10 sm:pt-44 sm:pb-20">
        <div className="grid gap-5 md:grid-cols-[1fr_0.8fr] md:items-end">
          <div>
            <p className="text-accent font-mono text-[12px] font-semibold tracking-[0.18em] uppercase">
              Projects · 2025–2026
            </p>
            <h1 className="text-foreground mt-3 max-w-[11ch] font-serif text-[3.15rem] leading-[0.98] font-medium tracking-[-0.04em] sm:text-[4rem] lg:text-[4.65rem]">
              Building quality into the system.
            </h1>
          </div>
          <p className="text-body-copy max-w-[39ch] text-[18px] leading-[1.55] tracking-tight md:justify-self-end md:text-[20px]">
            Test automation, backend systems, and engineering experiments—each
            built to make complex behavior easier to trust.
          </p>
        </div>
      </section>
      <Projects />
      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
