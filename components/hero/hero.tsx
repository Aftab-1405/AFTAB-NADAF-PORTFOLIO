import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { EMAIL, RESUME } from "@/lib/links";

export function Hero(): ReactNode {
  return (
    <section className="mx-auto grid w-full max-w-280 items-center gap-10 px-5 pt-12 pb-16 sm:px-8 sm:pt-20 sm:pb-24 md:grid-cols-[1.5fr_1fr] md:gap-14">
      <div>
        <h1 className="display text-[2.6rem] sm:text-[3.4rem] lg:text-[4.1rem]">
          I build AI agents, break them, then fix what I find.
        </h1>
        <p className="text-body-copy mt-6 max-w-[54ch] text-[18px] leading-[1.6]">
          I&rsquo;m Aftab Nadaf, an Associate Consultant at NuSummit
          Cybersecurity. I work on web, API and AI security, and I came to it
          from testing banking applications.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link
            href="/projects/moonlit"
            className="focus-ring bg-accent text-accent-foreground inline-flex h-12 items-center rounded-lg px-5 text-[16px] font-semibold transition-opacity hover:opacity-90"
          >
            See how I tested Moonlit
          </Link>
          <a
            href={RESUME}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring text-link py-2 text-[16px]"
          >
            Open résumé
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="focus-ring text-link py-2 text-[16px]"
          >
            Email me
          </a>
        </div>
      </div>
      <div className="relative aspect-square w-full max-w-90 justify-self-start overflow-hidden rounded-xl md:justify-self-end">
        <Image
          src="/images/avatar/aftab-nadaf-portrait.webp"
          alt="Aftab Nadaf wearing sunglasses outdoors"
          fill
          priority
          sizes="(max-width: 767px) 90vw, 360px"
          className="object-cover"
        />
      </div>
    </section>
  );
}
