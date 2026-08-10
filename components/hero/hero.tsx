import Image from "next/image";
import type { ReactNode } from "react";

import { HeroCtas } from "./hero-ctas";

const METRICS = [
  { value: "2 years", label: "SDET experience" },
  { value: "60%", label: "faster regression" },
  { value: "E2E", label: "banking workflows" },
  { value: "UI + API", label: "automation coverage" },
] as const;

const FOCUS_SKILLS = [
  "Selenium",
  "Playwright",
  "pytest",
  "API testing",
] as const;

export function Hero(): ReactNode {
  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 pt-36 pb-0 sm:px-10 sm:pt-44">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[1.08fr_0.92fr] md:gap-14">
          <div className="flex flex-col items-start gap-5">
            <p className="border-accent/20 bg-accent-soft text-accent inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] font-bold tracking-tight">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="bg-accent absolute inline-flex h-full w-full animate-ping rounded-full opacity-50 motion-reduce:animate-none" />
                <span className="bg-accent relative inline-flex h-2 w-2 rounded-full" />
              </span>
              Associate Consultant at NuSummit Cybersecurity
            </p>

            <p className="text-foreground/70 text-[17px] font-medium tracking-tight">
              Hey, I&rsquo;m Aftab <span aria-hidden="true">👋</span>
            </p>

            <h1 className="text-foreground max-w-[12ch] font-serif text-[3.15rem] leading-[0.98] font-medium tracking-[-0.04em] sm:text-[4rem] lg:text-[4.65rem]">
              I build <span className="text-accent">test automation</span> that
              makes releases safer.
            </h1>

            <p className="text-body-copy max-w-[48ch] text-[18px] leading-[1.55] tracking-tight sm:text-[20px]">
              <strong className="text-foreground font-bold">
                Associate Consultant
              </strong>{" "}
              at{" "}
              <strong className="text-foreground font-bold">
                NuSummit Cybersecurity
              </strong>{" "}
              with 2 years of experience across web, REST API, and corporate
              banking systems. I built a Selenium–pytest framework that cut
              regression execution time by 60%.
            </p>

            <HeroCtas />
          </div>

          <div className="flex justify-stretch md:justify-end">
            <div className="border-foreground/8 bg-background relative aspect-[4/5] w-full overflow-hidden rounded-4xl border p-1.5 shadow-sm md:max-w-96">
              <div className="bg-muted relative h-full w-full overflow-hidden rounded-[1.6rem]">
                <Image
                  src="/images/avatar/aftab-nadaf-portrait.webp"
                  alt="Portrait of Aftab Nadaf wearing sunglasses outdoors"
                  fill
                  priority
                  sizes="(max-width: 767px) 100vw, 384px"
                  className="object-cover transition duration-700 hover:scale-[1.02] motion-reduce:transition-none"
                />
                <div className="hero-skill-carousel absolute bottom-4 left-1/2 w-[88%] -translate-x-1/2 overflow-hidden rounded-xl border border-white/10 bg-black/35 py-2.5 text-white backdrop-blur-[2px]">
                  <p className="sr-only">
                    Core skills: {FOCUS_SKILLS.join(", ")}
                  </p>
                  <div
                    aria-hidden="true"
                    className="hero-skill-track flex w-max items-center"
                  >
                    {[0, 1].map((copy) => (
                      <div
                        key={copy}
                        className="flex shrink-0 items-center gap-3 pr-3"
                      >
                        {FOCUS_SKILLS.map((skill) => (
                          <span
                            key={`${copy}-${skill}`}
                            className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.08em] whitespace-nowrap uppercase"
                          >
                            {skill}
                            <span
                              aria-hidden="true"
                              className="bg-accent h-1.5 w-1.5 rounded-full"
                            />
                          </span>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-foreground/8 bg-background/75 mt-14 grid grid-cols-2 overflow-hidden rounded-3xl border backdrop-blur-sm sm:grid-cols-4">
          {METRICS.map((metric, index) => (
            <div
              key={metric.label}
              className={`px-5 py-5 sm:px-6 ${index > 0 ? "border-foreground/8 border-l" : ""} ${index === 2 ? "border-t border-l-0 sm:border-t-0 sm:border-l" : ""} ${index === 3 ? "border-t sm:border-t-0" : ""}`}
            >
              <p className="text-foreground font-serif text-[1.6rem] font-semibold tracking-tight">
                {metric.value}
              </p>
              <p className="text-muted-copy mt-0.5 text-[12px] tracking-tight sm:text-[13px]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
