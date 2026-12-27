// src/features/home/components/SystemStats.tsx
import { useLiveStats } from "../hooks/useLiveStats";
import { CpuStats } from "./CpuStats";
import { MemoryStats } from "./MemoryStats";
import { ProcessList } from "./ProcessList";
import { SystemStatsHeader } from "./SystemStatsHeader";

interface SystemStatsProps {
  className?: string;
  startAnimations: boolean;
}

export const SystemStats: React.FC<SystemStatsProps> = ({
  className,
  startAnimations,
}) => {
  const { cpuUsages, memoryUsage, swapUsage } = useLiveStats();

  return (
    <div className={className}>
      <SystemStatsHeader />
      <div className="my-4 border-t" />
      <CpuStats usages={cpuUsages} startTyping={startAnimations} />
      <div className="my-4 border-t" />
      <MemoryStats memory={memoryUsage} swap={swapUsage} />
      <div className="my-4 border-t" />
      <ProcessList startTyping={startAnimations} />
    </div>
  );
};
