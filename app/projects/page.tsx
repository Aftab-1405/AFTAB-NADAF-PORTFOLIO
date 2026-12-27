import { ContactCard } from "@/components/contact/contact-card";
import {
  MoonlitFeature,
  OmicronFeature,
} from "@/components/projects/featured-work";
import { ProjectList } from "@/components/projects/project-list";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Work",
  description:
    "Aftab Nadaf’s work: the Moonlit security assessment, Omicron for configuration checks, and earlier API and test automation projects.",
  path: "/projects",
});

export default function ProjectsPage(): ReactNode {
  return (
    <>
      <main id="main-content">
        <header className="mx-auto w-full max-w-280 px-5 pt-14 pb-4 sm:px-8 sm:pt-20">
          <h1 className="display text-[2.6rem] sm:text-[3.4rem]">Work</h1>
          <p className="text-body-copy mt-4 max-w-[56ch] text-[18px] leading-[1.6]">
            Two security projects in depth, then the APIs and test frameworks
            that came before them.
          </p>
        </header>
        <MoonlitFeature />
        <OmicronFeature />
        <section
          aria-labelledby="more-heading"
          className="mx-auto w-full max-w-280 px-5 py-14 sm:px-8 sm:py-20"
        >
          <h2
            id="more-heading"
            className="display mb-8 text-[1.6rem] sm:text-[2rem]"
          >
            Earlier projects
          </h2>
          <ProjectList />
        </section>
      </main>
      <ContactCard />
    </>
  );
}
