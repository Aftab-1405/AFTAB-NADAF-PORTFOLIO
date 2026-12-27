import { Education } from "@/components/about/education";
import { Experience } from "@/components/about/experience";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "About",
  description:
    "Aftab Nadaf’s path from testing banking APIs to application and AI security, with experience, tools and education.",
  path: "/about",
});

export default function AboutPage(): ReactNode {
  return (
    <>
      <main id="main-content">
        <header className="mx-auto w-full max-w-280 px-5 pt-14 pb-14 sm:px-8 sm:pt-20 sm:pb-20">
          <h1 className="display max-w-[17ch] text-[2.6rem] sm:text-[3.4rem] lg:text-[4rem]">
            I started by testing who could approve a payment.
          </h1>
          <div className="text-body-copy mt-7 max-w-[64ch] space-y-4 text-[18px] leading-[1.65]">
            <p>
              At Quality Kiosk I tested banking applications: which roles could
              start a transaction, which could approve it, and what limits
              applied to each user. It was QA work, but the questions were about
              access control.
            </p>
            <p>
              At NuSummit I moved into security full time. I worked on a
              vulnerability and configuration assessment project for a banking
              client, and built Omicron because the manual checks took too long.
            </p>
            <p>
              Now I&rsquo;m focused on application and AI security. Moonlit, the
              AI agent I built myself, is where I practise both sides: writing
              the code and attacking it.
            </p>
          </div>
        </header>
        <div className="mx-auto flex w-full max-w-280 flex-col gap-16 px-5 pb-10 sm:gap-20 sm:px-8">
          <Experience />
          <Stack />
          <Education />
        </div>
      </main>
      <ContactCard />
    </>
  );
}
