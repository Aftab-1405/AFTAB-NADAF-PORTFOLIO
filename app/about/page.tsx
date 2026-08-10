import { Education } from "@/components/about/education";
import { Experience } from "@/components/about/experience";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "About",
  description:
    "Associate Consultant at NuSummit Cybersecurity with 2 years of SDET experience across Selenium-Python frameworks, REST API automation, and E2E banking platform testing.",
  path: "/about",
});

export default function AboutPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-275 px-6 pt-36 pb-16 sm:px-10 sm:pt-44 sm:pb-24">
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <div>
            <p className="text-accent font-mono text-[12px] font-semibold tracking-[0.18em] uppercase">
              About me
            </p>
            <h1 className="text-foreground mt-3 max-w-[11ch] font-serif text-[3.15rem] leading-[0.98] font-medium tracking-[-0.04em] sm:text-[4rem] lg:text-[4.65rem]">
              Quality is a system, not a final check.
            </h1>
          </div>
          <div className="text-foreground/70 space-y-6 text-[17px] leading-[1.7] tracking-tight sm:text-[18px]">
            <p>
              I&rsquo;m{" "}
              <strong className="text-foreground font-semibold">
                Aftab Nadaf
              </strong>
              , an{" "}
              <strong className="text-foreground font-bold">
                Associate Consultant
              </strong>{" "}
              at{" "}
              <strong className="text-foreground font-bold">
                NuSummit Cybersecurity
              </strong>{" "}
              with 2 years of experience in SDET and test automation. I test web
              applications, REST APIs, and complex banking workflows, building
              systems that are structured, maintainable, and easy to trust.
            </p>
            <p>
              At Quality Kiosk, I delivered functional and E2E testing for the{" "}
              <strong className="text-foreground font-semibold">
                iGTB 2.0 corporate banking platform
              </strong>{" "}
              at IDFC First Bank—covering payment workflows, beneficiary
              management, maker-checker configurations, and UAT with the
              client&rsquo;s operations team.
            </p>
            <p>
              I also architected a hybrid Selenium–Python framework using POM
              and pytest that reduced regression execution time by{" "}
              <strong className="text-accent font-semibold">60%</strong> through
              parallel execution. In August 2026, I joined{" "}
              <strong className="text-foreground font-bold">
                NuSummit Cybersecurity
              </strong>{" "}
              as an{" "}
              <strong className="text-foreground font-bold">
                Associate Consultant
              </strong>
              , where I&rsquo;m continuing to deepen that work across quality
              engineering and cybersecurity.
            </p>
          </div>
        </div>

        <div className="border-foreground/8 bg-background/75 mt-12 grid overflow-hidden rounded-3xl border sm:grid-cols-3">
          {[
            ["2 years", "Professional experience"],
            ["60%", "Regression time reduced"],
            ["NEFT · RTGS · IMPS", "Banking flows tested"],
          ].map(([value, label], index) => (
            <div
              key={label}
              className={`p-5 sm:px-4 sm:py-6 lg:p-6 ${index ? "border-foreground/8 border-t sm:border-t-0 sm:border-l" : ""}`}
            >
              <p className="text-foreground font-serif text-[1.35rem] font-semibold tracking-[-0.02em] whitespace-nowrap lg:text-[1.5rem]">
                {value}
              </p>
              <p className="text-muted-copy mt-1 text-[12px] sm:text-[13px]">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-225 px-6 pb-20 sm:px-10 sm:pb-28">
        <div className="flex flex-col gap-12">
          <Experience />
          <Skills />
          <Stack />
          <Education />
        </div>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
