// src/features/projects/components/ProjectsSection.tsx
import { Meta } from "@/common/components/Meta";
import { projectsData } from "../utils/projectsData";
import { ProjectCard } from "./ProjectCard";

export const ProjectsSection: React.FC = () => {
  return (
    <section className="flex flex-col gap-10">
      <Meta
        title="Projects"
        description="Discover different projects I have built."
      />

      <div className="space-y-4 text-center">
        <h1>Projects</h1>
        <p className="text-muted-foreground text-lg">
          Discover different projects I have built.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projectsData().map((project) => (
          <ProjectCard key={project.name} project={project} headingLevel="h2" />
        ))}
      </div>
    </section>
  );
};
