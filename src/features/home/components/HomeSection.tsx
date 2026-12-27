// src/features/home/components/HomeSection.tsx
import { Link } from "react-router-dom";
import { Meta } from "@/common/components/Meta";
import { buttonVariants } from "@/common/shadcn/ui/button-variants";
import { ProjectCard } from "@/features/projects/components/ProjectCard";
import { projectsData } from "@/features/projects/utils/projectsData";
import { ConsoleSection } from "./ConsoleSection";
import { Globe } from "./Globe";

const PROJECT_COUNT = 3;

export const HomeSection: React.FC = () => {
  return (
    <div className="flex flex-col gap-16">
      <Meta
        title="Home"
        description="Yann Mazita (Yann-Patrick Mazita Kiaka) - Developer Portfolio"
      />

      <section className="flex flex-col items-center gap-6 text-center">
        <h1>Hello, friend.</h1>
        <Globe />
        <p className="max-w-xl text-lg text-balance">
          I&apos;m Yann Mazita, a developer specializing in React, Python,
          TypeScript and full-stack development.
        </p>
        <Link to="/projects" className={buttonVariants({ size: "lg" })}>
          Explore my projects
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover/button:translate-x-1"
          >
            →
          </span>
        </Link>
      </section>

      <ConsoleSection />

      <section className="border-t pt-9">
        <h2 className="text-[2rem] sm:text-[2.5rem]">Projects</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {projectsData()
            .slice(0, PROJECT_COUNT)
            .map((project) => (
              <ProjectCard
                key={project.name}
                project={project}
                headingLevel="h3"
                isCompact
              />
            ))}
        </div>
      </section>
    </div>
  );
};
