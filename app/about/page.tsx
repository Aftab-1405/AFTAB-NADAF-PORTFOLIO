import { Education } from "@/components/about/education";
import { Experience } from "@/components/about/experience";
import { PolaroidStrip } from "@/components/about/polaroid-strip";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "About",
  description:
    "2 years of SDET experience — Selenium-Python frameworks, REST API automation, and E2E banking platform testing. Built pipelines that cut regression time by 60%.",
  path: "/about",
});

export default function AboutPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-312 pt-40 sm:pt-56">
        <PolaroidStrip />
      </section>

      <section className="mx-auto w-full max-w-160 px-6 pt-20 pb-16 sm:px-10 sm:pt-28 sm:pb-24">
        <FadeIn delay={0.5}>
          <div className="rounded-4xl border border-foreground/5 bg-foreground/1.5 p-8 sm:p-12 dark:bg-foreground/3">
            <h1 className="font-serif text-[1.75rem] font-medium tracking-tight text-foreground sm:text-[2rem]">
              Hello! I&rsquo;m <span className="border-b border-foreground/30 pb-0.5">Aftab Nadaf</span>.
            </h1>
            <div className="mt-8 space-y-6 text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
              <p>
                I&rsquo;m an <strong className="font-semibold text-foreground">SDET / Automation Engineer</strong> with <strong className="font-semibold text-foreground">2 years of experience</strong> in manual and test automation for web applications and REST APIs. I build frameworks that teams can trust — structured, maintainable, and fast.
              </p>
              <p>
                Most recently, I delivered functional and E2E testing for the <strong className="font-semibold text-foreground">iGTB 2.0 corporate banking platform</strong> at IDFC First Bank — covering NEFT/RTGS/IMPS payment workflows, beneficiary management, maker-checker configurations, and UAT alongside the client&rsquo;s operations team. In parallel, I architected a <strong className="font-semibold text-foreground">hybrid Selenium-Python automation framework</strong> using POM and pytest that reduced regression suite execution time by <strong className="font-semibold text-foreground">60%</strong> through parallel execution.
              </p>
              <p>
                I&rsquo;m currently looking for my next <strong className="font-semibold text-foreground">SDET role</strong> — ideally one where I can keep deepening my automation and framework-design skills using <strong className="font-semibold text-foreground">Selenium, Playwright, pytest, and API testing tools</strong> to build test systems that scale with the product.
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto w-full max-w-[40rem] px-6 pb-20 sm:px-10 sm:pb-28">
        <FadeIn delay={0.1}>
          <div className="flex flex-col gap-10">
            <Experience />
            <Education />
            <Skills />
            <Stack />
          </div>
        </FadeIn>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
