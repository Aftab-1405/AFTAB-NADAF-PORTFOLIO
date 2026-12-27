import type { ReactNode } from "react";

export function Education(): ReactNode {
  return (
    <section aria-labelledby="education-heading">
      <h2
        id="education-heading"
        className="display text-[1.6rem] sm:text-[2rem]"
      >
        Education
      </h2>
      <div className="border-rule mt-6 grid gap-x-12 gap-y-2 border-y py-6 md:grid-cols-[18rem_1fr]">
        <h3 className="text-[17px] font-semibold">Shivaji University</h3>
        <p className="text-body-copy text-[17px] leading-[1.55]">
          B.Tech in Computer Science &amp; Engineering, CGPA 8.30/10
          <span className="text-muted-copy block text-[15px]">
            Kolhapur, 2021 – 2024
          </span>
        </p>
      </div>
    </section>
  );
}
