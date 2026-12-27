import Link from "next/link";
import type { ReactNode } from "react";

import { AccessGates } from "@/components/moonlit/access-gates";
import { Verdicts } from "@/components/omicron/verdicts";

export function MoonlitFeature(): ReactNode {
  return (
    <section
      aria-labelledby="moonlit-heading"
      className="mx-auto w-full max-w-275 px-6 py-12 sm:px-10 sm:py-16"
    >
      <div className="mb-9 grid gap-x-14 gap-y-4 md:grid-cols-2 md:items-end">
        <h2
          id="moonlit-heading"
          className="display text-[2.5rem] md:text-[3.25rem]"
        >
          Try to get past Moonlit.
        </h2>
        <div>
          <p className="text-body-copy max-w-[58ch] text-[17px] leading-[1.6]">
            Moonlit lets people ask a database questions in plain language. The
            agent can propose a query, but the app decides whether it runs. Pick
            a request and see where it stops.
          </p>
          <Link
            href="/projects/moonlit"
            className="focus-ring text-link mt-3 inline-block py-1 text-[16px]"
          >
            Read the security case study
          </Link>
        </div>
      </div>
      <AccessGates />
      <p className="text-muted-copy mt-3 text-[14px]">
        A simplified model of three of Moonlit&rsquo;s checks. It runs in this
        page and doesn&rsquo;t contact the real app.
      </p>
    </section>
  );
}

export function OmicronFeature(): ReactNode {
  return (
    <section
      aria-labelledby="omicron-heading"
      className="mx-auto grid w-full max-w-275 gap-x-14 gap-y-9 px-6 py-12 sm:px-10 sm:py-16 md:grid-cols-2 md:items-center"
    >
      <div>
        <h2
          id="omicron-heading"
          className="display text-[2.5rem] md:text-[3.25rem]"
        >
          When Omicron can&rsquo;t tell, it asks a person.
        </h2>
        <p className="text-body-copy mt-5 max-w-[56ch] text-[17px] leading-[1.6]">
          Checking security controls by hand used to take hours, so I built
          Omicron on a banking client project at NuSummit. An AI agent turns
          each written requirement into a rule. Plain Python then compares the
          rule with the evidence, so the model never decides the verdict.
        </p>
        <p className="text-body-copy mt-4 max-w-[56ch] text-[17px] leading-[1.6]">
          In a pilot test it checked{" "}
          <strong className="text-foreground font-semibold">
            64 controls in 10 minutes
          </strong>
          , an estimated 92% less time than a manual review.
        </p>
      </div>
      <Verdicts />
    </section>
  );
}
