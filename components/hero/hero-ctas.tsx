"use client";

import { ArrowRight } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import type { ReactNode } from "react";

import { ContactButton } from "@/components/contact/contact-button";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroCtas(): ReactNode {
  return (
    <LayoutGroup>
      <motion.div
        layout
        transition={{ layout: { duration: 0.55, ease: EASE } }}
        className="mt-2 flex flex-wrap items-center gap-3"
      >
        <ContactButton />

        <motion.div
          layout
          transition={{ layout: { duration: 0.55, ease: EASE } }}
        >
          <a
            href="https://drive.google.com/file/d/1cbebScFYSpSBmhGS9FKq87mkUKdldysm/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            style={{ borderRadius: 12 }}
            className="border border-foreground/5 focus-ring group inline-flex h-11 cursor-pointer items-center justify-center gap-2 bg-background px-5 text-sm font-medium text-foreground shadow-2xl transition-colors hover:bg-foreground/4"
          >
            Resume
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </motion.div>
    </LayoutGroup>
  );
}
