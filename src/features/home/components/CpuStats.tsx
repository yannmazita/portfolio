// src/features/home/components/CpuStats.tsx
import { ProgressBar } from "./ProgressBar";
import { CPU_CORES } from "../utils/stats-data";
import { TypedText } from "./TypedText";

/**
 * @interface CpuStatsProps
 * @field usages - Array of percentages, one for each core
 * @field startTyping - When true, the typing animation will begin.
 */
interface CpuStatsProps {
  usages: number[];
  startTyping: boolean;
}

export const CpuStats: React.FC<CpuStatsProps> = ({ usages, startTyping }) => {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
      {CPU_CORES.map((core, index) => (
        <div key={core.id} className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground w-3 shrink-0">{core.id}</span>
          <div className="flex-1">
            <ProgressBar value={usages[index] ?? 0} />
          </div>
          <span className="text-sea w-22 shrink-0">
            <TypedText
              text={`[${core.name}]`}
              start={startTyping}
              startDelay={index * 200}
            />
          </span>
          <span className="w-12 shrink-0 text-right">
            {(usages[index] ?? 0).toFixed(1)}%
          </span>
        </div>
      ))}
    </div>
  );
};
