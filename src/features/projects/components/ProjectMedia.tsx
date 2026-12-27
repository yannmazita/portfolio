// src/features/projects/components/ProjectMedia.tsx
import { useMediaQuery } from "@/common/hooks/useMediaQuery";
import { PortfolioProject } from "../types";

interface ProjectMediaProps {
  project: PortfolioProject;
  /** Shows a still frame instead of playing the video. */
  isStill?: boolean;
}

/** Shown for projects without a video. It turns when its card is hovered. */
const HalfMoon: React.FC = () => (
  <div
    className="bg-muted flex h-full items-center justify-center"
    aria-hidden="true"
  >
    <div className="to-sea from-secondary aspect-square h-4/5 rounded-full bg-linear-to-r from-50% to-50% transition-transform duration-700 group-hover/card:rotate-180" />
  </div>
);

/** Fills its container with the project's video. */
export const ProjectMedia: React.FC<ProjectMediaProps> = ({
  project,
  isStill = false,
}) => {
  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)",
  );

  if (!project.mediaUrl) return <HalfMoon />;

  if (isStill) {
    return (
      <video
        muted
        playsInline
        preload="metadata"
        className="h-full w-full object-cover"
        aria-hidden="true"
        // Safari shows nothing before playback unless a time is given.
        src={`${project.mediaUrl}#t=0.1`}
      />
    );
  }

  return (
    <video
      key={project.mediaUrl}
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
  );
};
