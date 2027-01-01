// src/features/home/components/HomeSection.tsx
import { Meta } from "@/common/components/Meta";
import { Panel } from "@/common/components/Panel";
import { ProjectCard } from "@/features/projects/components/ProjectCard";
import { projectsData } from "@/features/projects/utils/projectsData";
import { HeroSection } from "./HeroSection";
import { SystemStats } from "./SystemStats";

const PROJECT_COUNT = 3;

export const HomeSection: React.FC = () => {
  return (
    <div className="flex flex-col gap-14">
      <Meta
        title="Home"
        description="Yann Mazita (Yann-Patrick Mazita Kiaka) - Developer Portfolio"
      />

      <HeroSection />

      <Panel title="Highlights">
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-3">
          {projectsData()
            .slice(0, PROJECT_COUNT)
            .map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
        </div>
      </Panel>

      <SystemStats />
    </div>
  );
};
