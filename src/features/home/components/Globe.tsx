// src/features/home/components/Globe.tsx
import seaUrl from "@/assets/globe-sea.jpg";
import skyUrl from "@/assets/globe-sky.jpg";

/** The mazita.world globe: drifting clouds above a swelling sea. */
export const Globe: React.FC = () => (
  <div
    role="img"
    aria-label="A globe split between cloudy sky and open sea"
    className="relative aspect-square w-full max-w-[400px] overflow-hidden rounded-full"
  >
    <div className="absolute inset-x-0 top-0 h-[54.4%] overflow-hidden">
      <img src={skyUrl} alt="" className="animate-drift h-full w-full" />
    </div>
    <div className="absolute inset-x-0 bottom-0 h-[44.4%] overflow-hidden">
      <img src={seaUrl} alt="" className="animate-swell h-full w-full" />
    </div>
  </div>
);
