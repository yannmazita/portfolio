// src/features/home/components/Globe.tsx
import seaUrl from "@/assets/globe-sea.jpg";
import skyUrl from "@/assets/globe-sky.jpg";
import { Lightning } from "@/common/components/Lightning/Lightning";
import { LightningOptions } from "@/common/components/Lightning/types";

/** Bolts run around the rim. The canvas is 110% of the globe, for the glow. */
const RIM_LIGHTNING: Partial<LightningOptions> = {
  perimeterMode: "circle",
  perimeterSize: 1 / 1.1,
  perimeterBidirectional: true,
  minDelay: 10,
  maxDelay: 60,
  minCreateCount: 1,
  maxCreateCount: 3,
  minPathLength: 12,
  maxPathLength: 32,
  minSpeed: 14,
  maxSpeed: 24,
  minLineWidth: 1.5,
  maxLineWidth: 3,
};

interface GlobeProps {
  /** Lets the lightning loose. */
  isStormy: boolean;
}

/** The mazita.world globe, with a storm coming in after dark. */
export const Globe: React.FC<GlobeProps> = ({ isStormy }) => (
  <div className="relative w-full max-w-[340px]">
    <div
      role="img"
      aria-label="A globe split between a stormy sky and open sea"
      className="relative aspect-square overflow-hidden rounded-full"
    >
      <div className="absolute inset-x-0 top-0 h-[54.4%] overflow-hidden">
        <img
          src={skyUrl}
          alt=""
          className="animate-drift h-full w-full dark:brightness-65 dark:contrast-150 dark:saturate-75"
        />
        <div className="animate-flash absolute inset-0 hidden bg-[radial-gradient(circle_at_65%_60%,#dcebff,transparent_70%)] opacity-0 dark:block" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[44.4%] overflow-hidden">
        <img
          src={seaUrl}
          alt=""
          className="animate-swell h-full w-full dark:brightness-80 dark:contrast-125"
        />
      </div>
    </div>
    {isStormy && (
      <Lightning options={RIM_LIGHTNING} className="-inset-[5%] size-[110%]" />
    )}
  </div>
);
