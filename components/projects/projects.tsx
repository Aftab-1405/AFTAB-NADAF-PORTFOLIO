import { ArrowRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type Project = {
  id: string;
  name: string;
  category: string;
  headline: string;
  description: string;
  date: string;
  link: string;
  caseStudy?: string;
  image: string;
  stack: readonly string[];
  proof: readonly string[];
};

const PROJECTS: readonly Project[] = [
  {
    id: "moonlit",
    name: "Moonlit AI Agent",
    category: "Featured · AI security",
    headline: "An AI database agent I built, attacked and fixed.",
    description:
      "I ran a VA/PT across its web, API, source code and AI layers. The case study covers five vulnerabilities I fixed, each with regression tests you can read.",
    date: "Jul 2026",
    link: "https://github.com/Aftab-1405/Moonlit-AI-Agent",
    caseStudy: "/projects/moonlit",
    image: "/images/projects/moonlit-ai-agent-project.webp",
    stack: ["LangGraph", "FastAPI", "Qdrant", "SQL"],
    proof: [
      "Web, API & AI VA/PT",
      "5 vulnerabilities fixed",
      "Read-only SQL",
      "Isolated retrieval",
    ],
  },
  {
    id: "journal-app",
    name: "Journal Management System",
    category: "Secure backend API",
    headline:
      "A personal journal API designed around authentication, authorization, and data isolation.",
    description:
      "A Spring Boot service with BCrypt credentials, role-based access control, and strict per-user isolation across journal endpoints.",
    date: "Jan 2026",
    link: "https://github.com/Aftab-1405/Journal-Management-System",
    image: "/images/projects/journal-management-system-project.webp",
    stack: ["Java", "Spring Boot", "MongoDB", "RBAC"],
    proof: ["BCrypt credentials", "Role-based access", "Per-user isolation"],
  },
  {
    id: "demn-backend",
    name: "DEMN Backend",
    category: "Backend quality system",
    headline:
      "A social platform API with an automated fact-checking and moderation pipeline.",
    description:
      "Every post and reel passes through OCR or speech extraction, claim validation, source checks, and content moderation before publishing.",
    date: "Dec 2025",
    link: "https://github.com/Aftab-1405/DEMN-BACK-END",
    image: "/images/projects/demn-back-end-project.webp",
    stack: ["Flask", "Celery", "OCR", "REST API"],
    proof: ["Async pipeline", "Source validation", "Multimodal moderation"],
  },
  {
    id: "nopcommerce-automation",
    name: "NopCommerce Automation",
    category: "Test automation",
    headline:
      "A maintainable UI automation framework built for fast, diagnosable regression testing.",
    description:
      "A Selenium and pytest framework for the NopCommerce admin panel, structured around the Page Object Model with data-driven execution and useful failure artifacts.",
    date: "Jul 2026",
    link: "https://github.com/Aftab-1405/pytest-selenium-automation-framework",
    caseStudy: "/projects/nopcommerce-automation",
    image: "/images/projects/pytest-selenium-pom-project.webp",
    stack: ["Python", "Selenium", "pytest", "POM"],
    proof: [
      "Parallel execution",
      "Excel-based DDT",
      "HTML reports",
      "Screenshots on failure",
    ],
  },
  {
    id: "payroll-system",
    name: "Employee Payroll System",
    category: "Java · OOP",
    headline:
      "A focused payroll model for practicing clean object-oriented design.",
    description:
      "A console application that models full-time and part-time employees with distinct salary rules and shared abstractions.",
    date: "Aug 2025",
    link: "https://github.com/Aftab-1405/Employee-Payroll-Management-System",
    image: "/images/projects/employee-payroll-management-system-project.webp",
    stack: ["Java", "OOP", "Inheritance"],
    proof: ["Salary rules", "Shared abstractions", "Extensible model"],
  },
];

type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const items = viewMoreVisible ? PROJECTS.slice(0, 3) : PROJECTS;

  return (
    <section
      className="relative w-full"
      aria-labelledby={withHeadline ? "projects-heading" : undefined}
    >
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <div className="flex flex-col items-center gap-4 pt-8 pb-10 text-center sm:pt-12 sm:pb-14">
            <p className="text-accent font-mono text-[12px] font-semibold tracking-[0.18em] uppercase">
              Selected work
            </p>
            <h2
              id="projects-heading"
              className="text-foreground font-display text-[2.75rem] leading-none font-medium tracking-[-0.04em] md:text-[3.5rem]"
            >
              Built, then tested.
            </h2>
            <p className="text-body-copy max-w-[42ch] text-[18px] leading-[1.5] tracking-tight sm:text-[20px]">
              Applications I built around permissions, private data and content
              checks.
            </p>
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
          {items.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={index === 0}
            />
          ))}
        </div>

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/projects"
              className="focus-ring group border-foreground/10 bg-background text-foreground hover:border-accent/30 hover:bg-accent-soft hover:text-accent inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium transition-colors"
            >
              Explore all projects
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
  featured,
}: {
  project: Project;
  featured: boolean;
}): ReactNode {
  const href = project.caseStudy ?? project.link;
  const isExternal = href.startsWith("http");

  return (
    <div className={featured ? "md:col-span-2" : ""}>
      <Link
        href={href}
        {...(isExternal
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        aria-label={
          isExternal
            ? `${project.name} on GitHub (opens in a new tab)`
            : `Read the ${project.name} case study`
        }
        className="project-card focus-ring group block h-full rounded-[1.75rem]"
      >
        <article
          className={`border-foreground/8 bg-background grid h-full overflow-hidden rounded-[1.75rem] border p-3.5 ${
            featured
              ? "gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch"
              : "gap-5"
          }`}
        >
          <div className="ring-foreground/5 relative aspect-[3/2] self-center overflow-hidden rounded-2xl bg-[#02040d] ring-1">
            <Image
              src={project.image}
              alt=""
              fill
              sizes={
                featured
                  ? "(max-width: 1023px) 100vw, 620px"
                  : "(max-width: 767px) 100vw, 520px"
              }
              className={`${featured ? "object-contain" : "object-cover"} transition-transform duration-700 group-hover:scale-[1.025] motion-reduce:transition-none`}
            />
          </div>

          <div
            className={`flex flex-col px-2 pb-2 ${featured ? "justify-center py-4 lg:px-7" : ""}`}
          >
            <div className="flex items-center gap-3">
              <p className="text-accent font-mono text-[11px] font-semibold tracking-[0.14em] uppercase">
                {project.category}
              </p>
              <ExternalLink
                className="text-muted-copy group-hover:text-accent ml-auto h-3.5 w-3.5 transition-colors"
                aria-hidden="true"
              />
            </div>

            <h3
              className={`text-foreground font-display mt-3 leading-[1.05] font-semibold tracking-[-0.035em] ${featured ? "text-[2rem] sm:text-[2.5rem]" : "text-[1.65rem]"}`}
            >
              {project.name}
            </h3>
            <p
              className={`text-foreground mt-3 leading-snug font-medium tracking-tight ${featured ? "text-[19px]" : "text-[17px]"}`}
            >
              {project.headline}
            </p>
            <p className="text-muted-copy mt-3 text-[14px] leading-relaxed tracking-tight sm:text-[15px]">
              {project.description}
            </p>

            <ul
              className="mt-5 flex flex-wrap gap-2"
              aria-label="Technology stack"
            >
              {project.stack.map((item) => (
                <li
                  key={item}
                  className="border-foreground/8 bg-foreground/[0.025] text-foreground/65 rounded-lg border px-2.5 py-1 text-[12px] font-medium"
                >
                  {item}
                </li>
              ))}
            </ul>

            <ul
              className="border-foreground/8 mt-5 grid gap-2 border-t pt-4 sm:grid-cols-2"
              aria-label="Project highlights"
            >
              {project.proof.map((item) => (
                <li
                  key={item}
                  className="text-muted-copy flex items-center gap-2 text-[12px]"
                >
                  <span
                    className="bg-accent h-1.5 w-1.5 rounded-full"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div className="text-muted-copy mt-5 flex items-center text-[12px]">
              <span>{project.date}</span>
              <span className="text-foreground/70 group-hover:text-accent ml-auto inline-flex items-center gap-1.5 font-medium transition-colors">
                {project.caseStudy ? "Read case study" : "View repository"}
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </div>
        </article>
      </Link>
    </div>
  );
}
