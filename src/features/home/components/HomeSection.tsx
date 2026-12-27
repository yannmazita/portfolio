// src/features/home/components/HomeSection.tsx
import { Meta } from "@/common/components/Meta";
import { ProjectCard } from "@/features/projects/components/ProjectCard";
import { projectsData } from "@/features/projects/utils/projectsData";
import { HeroSection } from "./HeroSection";
import { SystemStats } from "./SystemStats";

const PROJECT_COUNT = 3;

export const HomeSection: React.FC = () => {
  return (
    <div className="flex flex-col gap-16">
      <Meta
        title="Home"
        description="Yann Mazita (Yann-Patrick Mazita Kiaka) - Developer Portfolio"
      />

      <HeroSection />
      <SystemStats />

      <section className="border-t pt-9">
        <h2 className="text-[2rem]">Highlights</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {projectsData()
            .slice(0, PROJECT_COUNT)
            .map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
        </div>
      </section>
    </div>
  );
};
