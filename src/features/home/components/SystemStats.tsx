// src/features/home/components/SystemStats.tsx
import { useRef } from "react";
import { useHasBeenSeen } from "../hooks/useHasBeenSeen";
import { useLiveStats } from "../hooks/useLiveStats";
import { CpuStats } from "./CpuStats";
import { MemoryStats } from "./MemoryStats";
import { ProcessList } from "./ProcessList";
import { SystemStatsHeader } from "./SystemStatsHeader";

/** Typing starts once the stats are scrolled into view. */
export const SystemStats: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const hasBeenSeen = useHasBeenSeen(sectionRef);
  const { cpuUsages, memoryUsage, swapUsage } = useLiveStats();

  return (
    <section
      ref={sectionRef}
      className="bg-card text-card-foreground clip-bl-border mx-auto w-full max-w-2xl border p-4 font-mono sm:p-6"
    >
      <SystemStatsHeader />
      <div className="my-4 border-t" />
      <CpuStats usages={cpuUsages} startTyping={hasBeenSeen} />
      <div className="my-4 border-t" />
      <MemoryStats memory={memoryUsage} swap={swapUsage} />
      <div className="my-4 border-t" />
      <ProcessList startTyping={hasBeenSeen} />
    </section>
  );
};
