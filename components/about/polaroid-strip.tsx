"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef, useSyncExternalStore, type ReactNode } from "react";

type PolaroidSkill = {
  id: string;
  name: string;
  slug: string;
  iconUrl?: string;
  bgColor: string;
  rotate: number;
};

const SKILLS: PolaroidSkill[] = [
  { id: "python", name: "Python", slug: "python", iconUrl: "/images/icons/python.svg", bgColor: "#3776AB", rotate: -8 },
  { id: "selenium", name: "Selenium", slug: "selenium", iconUrl: "/images/icons/selenium.svg", bgColor: "#43B02A", rotate: 6 },
  {
    id: "playwright",
    name: "Playwright",
    slug: "playwright",
    iconUrl: "/images/icons/playwright.svg",
    bgColor: "#2EAD33",
    rotate: -4,
  },
  { id: "pytest", name: "Pytest", slug: "pytest", iconUrl: "/images/icons/pytest.svg", bgColor: "#0A9EDC", rotate: 7 },
  { id: "postman", name: "Postman", slug: "postman", iconUrl: "/images/icons/postman.svg", bgColor: "#FF6C37", rotate: -6 },
  { id: "git", name: "Git", slug: "git", iconUrl: "/images/icons/git.svg", bgColor: "#F05032", rotate: 5 },
];

const EASE = [0.22, 1, 0.36, 1] as const;

function PolaroidCard({
  skill,
  index,
}: {
  skill: PolaroidSkill;
  index: number;
}): ReactNode {
  const ref = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 220, damping: 18, mass: 0.6 });
  const tx = useTransform(sx, (v) => `${v}px`);
  const ty = useTransform(sy, (v) => `${v}px`);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>): void => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const max = 18;
    const k = 0.25;
    mx.set(Math.max(-max, Math.min(max, dx * k)));
    my.set(Math.max(-max, Math.min(max, dy * k)));
  };

  const handleLeave = (): void => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      initial={{ opacity: 0, y: -120, filter: "blur(18px)", rotate: skill.rotate }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)", rotate: skill.rotate }}
      transition={{
        duration: 0.9,
        delay: 0.05 + index * 0.08,
        ease: EASE,
      }}
      style={{
        x: tx,
        y: ty,
        rotate: skill.rotate,
      }}
      className="relative flex flex-col aspect-[3/4] w-[clamp(6.5rem,12vw,9.5rem)] shrink-0 overflow-hidden rounded-2xl border-4 border-neutral-300/60 bg-white p-2 shadow-sm transition-all dark:border-neutral-700/60 dark:bg-neutral-900"
    >
      {/* Top area displaying technology icon */}
      <div
        className="relative flex flex-1 items-center justify-center rounded-xl p-3 overflow-hidden"
        style={{ backgroundColor: `${skill.bgColor}15` }}
      >
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-xs dark:bg-white"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={skill.iconUrl ?? `https://cdn.simpleicons.org/${skill.slug}`}
            alt={skill.name}
            className="h-6 w-6 object-contain"
            draggable={false}
          />
        </div>
      </div>
      {/* Bottom area Polaroid caption */}
      <div className="pt-2 pb-1 text-center">
        <span className="text-[13px] font-semibold tracking-tight text-neutral-800 dark:text-neutral-200">
          {skill.name}
        </span>
      </div>
    </motion.div>
  );
}

export function PolaroidStrip(): ReactNode {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  if (!mounted) {
    return <div aria-hidden="true" className="h-[clamp(8rem,15vw,12rem)] w-full" />;
  }

  return (
    <div className="flex flex-wrap w-full items-start justify-center gap-2 px-4 sm:gap-3 sm:px-8">
      {SKILLS.map((skill, i) => (
        <PolaroidCard key={skill.id} skill={skill} index={i} />
      ))}
    </div>
  );
}
