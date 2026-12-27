// src/features/projects/components/ProjectCard.tsx
import { Card } from "@/common/components/Card";
import { TagList } from "@/common/components/TagList";
import { useMediaQuery } from "@/common/hooks/useMediaQuery";
import { PortfolioProject } from "../types";

interface ProjectCardProps {
  project: PortfolioProject;
  /** The heading level that fits the page the card is on. */
  headingLevel: "h2" | "h3";
  /** Leaves out the longer description and the tech stack. */
  isCompact?: boolean;
}

/** Shown for projects without a video. It turns when the card is hovered. */
const HalfMoon: React.FC = () => (
  <div className="flex h-full items-center justify-center" aria-hidden="true">
    <div className="to-sea from-secondary aspect-square h-4/5 rounded-full bg-linear-to-r from-50% to-50% transition-transform duration-700 group-hover/card:rotate-180" />
  </div>
);

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  headingLevel: Heading,
  isCompact = false,
}) => {
  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)",
  );

  return (
    <Card className="group/card hover:border-sea flex flex-col overflow-hidden p-0 transition-[translate,border-color] duration-200 hover:-translate-y-1.5">
      <div className="bg-muted aspect-video overflow-hidden">
        {project.mediaUrl ? (
          <video
            autoPlay={!prefersReducedMotion}
            controls={prefersReducedMotion}
            loop
            muted
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
            aria-label={`${project.name} timelapse`}
            poster={project.thumbnailUrl}
          >
            <source src={project.mediaUrl} type="video/mp4" />
            {`${project.name} timelapse video not supported.`}
          </video>
        ) : (
          <HalfMoon />
        )}
      </div>

      <div className="flex grow flex-col gap-3 p-4 text-sm">
        <Heading className="text-lg leading-tight font-semibold tracking-normal">
          {project.name}
        </Heading>
        <p>{project.shortDescription}</p>
        {!isCompact && (
          <>
            <p className="text-muted-foreground">{project.description}</p>
            {project.techStack && <TagList tags={project.techStack} />}
          </>
        )}

        <a
          href={project.projectLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Discover ${project.name}`}
          className="mt-auto self-start border-b border-current"
        >
          Discover
          <span
            aria-hidden="true"
            className="ml-1.5 inline-block transition-transform duration-200 group-hover/card:translate-x-1"
          >
            →
          </span>
        </a>
      </div>
    </Card>
  );
};
