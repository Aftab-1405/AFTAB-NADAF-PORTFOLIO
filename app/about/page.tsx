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
    "Aftab Nadaf on testing banking APIs, automating configuration assessments at NuSummit and securing Moonlit, a personal AI database assistant.",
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
            <h1 className="text-foreground font-display mt-3 max-w-[11ch] text-[3.15rem] leading-[0.98] font-medium tracking-[-0.04em] sm:text-[4rem] lg:text-[4.65rem]">
              From banking APIs to AI security.
            </h1>
          </div>
          <div className="text-foreground/70 space-y-6 text-[17px] leading-[1.7] tracking-tight sm:text-[18px]">
            <p>
              I&rsquo;m Aftab Nadaf, an Associate Consultant at NuSummit
              Cybersecurity. I work on web, API and AI security, after a
              vulnerability assessment project for a banking client.
            </p>
            <p>
              I built <strong>Omicron</strong> to speed up configuration
              assessments. An LLM translates requirements into rules. Python
              checks the evidence and flags ambiguous cases for human review. In
              a pilot test, it checked 64 controls in 10 minutes, an estimated
              92% less time than a manual review.
            </p>
            <p>
              At Quality Kiosk, I tested who could initiate and approve banking
              transactions. I took that same question of permissions into{" "}
              <strong>Moonlit</strong>, an AI database agent I built myself,
              then attacked to see what it would let through.
            </p>
          </div>
        </div>

        <div className="border-foreground/8 bg-background/75 mt-12 grid overflow-hidden rounded-3xl border sm:grid-cols-3">
          {[
            ["2 years", "Professional experience"],
            ["64", "Controls checked in a 10-min pilot"],
            ["92%", "Estimated analysis time saved"],
          ].map(([value, label], index) => (
            <div
              key={label}
              className={`p-5 sm:px-4 sm:py-6 lg:p-6 ${index ? "border-foreground/8 border-t sm:border-t-0 sm:border-l" : ""}`}
            >
              <p className="text-foreground font-display text-[1.35rem] font-semibold tracking-[-0.02em] whitespace-nowrap lg:text-[1.5rem]">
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
