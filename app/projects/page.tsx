import { ContactCard } from "@/components/contact/contact-card";
import { OmicronFeature } from "@/components/projects/featured-work";
import { Projects } from "@/components/projects/projects";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Projects",
  description:
    "Explore Aftab Nadaf’s security projects, including Moonlit’s read-only SQL tools, isolated retrieval and a journal API with per-user access controls.",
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
            <h1 className="text-foreground font-display mt-3 max-w-[11ch] text-[3.15rem] leading-[0.98] font-medium tracking-[-0.04em] sm:text-[4rem] lg:text-[4.65rem]">
              Security in practice.
            </h1>
          </div>
          <p className="text-body-copy max-w-[39ch] text-[18px] leading-[1.55] tracking-tight md:justify-self-end md:text-[20px]">
            From a database agent to a private journal, these projects explore
            what each user can read, change and share.
          </p>
        </div>
      </section>
      <Projects />
      <div className="h-10" />
      <OmicronFeature />
      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
