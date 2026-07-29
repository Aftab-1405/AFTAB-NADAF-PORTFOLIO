import {
  ArrowRight,
  Bot,
  Database,
  ExternalLink,
  Notebook,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import Link from "next/link";

import { DottedPattern } from "@/components/ui/dotted-pattern";
import { FadeIn } from "@/components/ui/motion-primitives";

type Project = {
  id: string;
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  title: string;
  description: string;
  meta: string;
  link: string;
  image?: string;
};

const PROJECTS: Project[] = [
  {
    id: "nopcommerce-automation",
    icon: ShieldCheck,
    iconLabel: "NopCommerce Test Suite",
    title:
      "A Selenium + pytest UI automation framework built on the Page Object Model.",
    description:
      "Data-driven test suite for the NopCommerce admin panel: POM-structured page objects, Excel-based DDT, structured logging, screenshot-on-failure, and self-contained HTML reports.",
    meta: "Test Automation Framework, Jul 2026",
    link: "https://github.com/Aftab-1405/pytest-selenium-automation-framework",
    image: "/images/projects/pytest-selenium-pom-project.png",
  },
  {
    id: "moonlit",
    icon: Bot,
    iconLabel: "Moonlit",
    title:
      "An agentic AI platform that lets you query relational databases in plain English.",
    description:
      "A LangGraph ReAct agent (FastAPI + React) that explores schema, plans queries, and executes safe read-only SQL across Postgres, MySQL, SQL Server, and Oracle.",
    meta: "Full-Stack AI Agent, Jul 2026",
    link: "https://github.com/Aftab-1405/Moonlit-AI-Agent",
    image: "/images/projects/moonlit-ai-agent-project.png",
  },
  {
    id: "demn-backend",
    icon: Database,
    iconLabel: "DEMN Backend",
    title:
      "A social media backend with AI-powered fact-checking built in.",
    description:
      "Flask + Celery API where every post and reel runs through an AI verification pipeline: OCR/speech extraction, claim checking with source validation, and content moderation.",
    meta: "Backend API, Dec 2025",
    link: "https://github.com/Aftab-1405/DEMN-BACK-END",
    image: "/images/projects/demn-back-end-project.png",
  },
  {
    id: "journal-app",
    icon: Notebook,
    iconLabel: "Journal App",
    title: "A secure REST API for personal journal management.",
    description:
      "Spring Boot + MongoDB service with BCrypt-hashed credentials, role-based access control, and strict per-user data isolation across all journal endpoints.",
    meta: "Backend API, Jan 2026",
    link: "https://github.com/Aftab-1405/Journal-Management-System",
    image: "/images/projects/journal-management-system-project.png",
  },
  {
    id: "payroll-system",
    icon: Wallet,
    iconLabel: "Payroll System",
    title:
      "A console-based payroll manager built to practice core OOP design.",
    description:
      "Java application modeling full-time and part-time employees with distinct salary rules, written as a hands-on exercise in object-oriented design principles.",
    meta: "Java / OOP, Aug 2025",
    link: "https://github.com/Aftab-1405/Employee-Payroll-Management-System",
    image: "/images/projects/employee-payroll-management-system-project.png",
  },
];

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const items = viewMoreVisible ? PROJECTS.slice(0, 4) : PROJECTS;

  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pt-12 pb-10 text-center sm:pt-20 sm:pb-14">
            <h2 className="font-serif text-[2.5rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3rem] lg:text-[3.5rem]">
              My projects
            </h2>
            <p className="max-w-[33ch] text-[18px] leading-[1.45] tracking-tight text-foreground/65 sm:text-[20px]">
              Automation frameworks and backend systems I&rsquo;ve built to
              sharpen how I test, and how I think about quality.
            </p>
          </FadeIn>
        ) : null}

        <div className="columns-1 gap-6 md:columns-2 md:gap-7">
          {items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/projects"
              className="border border-foreground/8 focus-ring group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              View all projects
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}): ReactNode {
  const Icon = project.icon;
  return (
    <FadeIn
      delay={Math.min(index * 0.06, 0.3)}
      className="mb-6 break-inside-avoid md:mb-7"
    >
      <Link
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.iconLabel} on GitHub`}
        className="project-card focus-ring group block cursor-pointer rounded-3xl"
      >
        <article className="flex flex-col gap-4 rounded-3xl border border-foreground/8 bg-background p-3 sm:p-3.5">
          <header className="flex items-center gap-2.5 px-1 pt-2">
            <span className="text-sm font-medium tracking-tight text-foreground">
              {project.iconLabel}
            </span>
            <ExternalLink
              className="ml-auto h-3.5 w-3.5 text-foreground/40"
              aria-hidden="true"
            />
          </header>

          <div
            className="project-card__image ring-foreground/5 relative flex w-full items-center justify-center overflow-hidden rounded-2xl bg-foreground/5 ring-1"
            style={{ aspectRatio: 3 / 2 }}
          >
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                draggable={false}
              />
            ) : (
              <>
                <div className="project-card__image-inner">
                  <DottedPattern className="absolute inset-0 h-full w-full" />
                </div>
                <Icon
                  className="relative h-10 w-10 text-foreground/25"
                  aria-hidden="true"
                />
              </>
            )}
          </div>

          <div className="flex flex-col gap-2.5 px-1 pb-1">
            <h3 className="text-[20px] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[22px]">
              {project.title}
            </h3>
            <p className="text-[14px] leading-normal tracking-tight text-foreground/65 sm:text-[15px]">
              {project.description}
            </p>
          </div>

          <p className="px-1 pb-2 text-[12px] tracking-tight text-foreground/50">
            {project.meta}
          </p>
        </article>
      </Link>
    </FadeIn>
  );
}
