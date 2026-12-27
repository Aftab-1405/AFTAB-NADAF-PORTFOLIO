import { ContactCard } from "@/components/contact/contact-card";
import { Hero } from "@/components/hero/hero";
import {
  MoonlitFeature,
  OmicronFeature,
} from "@/components/projects/featured-work";
import { ProjectList } from "@/components/projects/project-list";
import { createMetadata, siteConfig } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Application & AI Security",
  description: siteConfig.description,
  path: "/",
});

export default function HomePage(): ReactNode {
  return (
    <>
      <main id="main-content">
        <Hero />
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
            Other things I&rsquo;ve built
          </h2>
          <ProjectList />
        </section>
      </main>
      <ContactCard />
    </>
  );
}
