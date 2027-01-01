// src/features/home/components/SystemStats.tsx
import { useRef } from "react";
import { Panel } from "@/common/components/Panel";
import { useHasBeenSeen } from "../hooks/useHasBeenSeen";
import { useLiveStats } from "../hooks/useLiveStats";
import { CpuStats } from "./CpuStats";
import { MemoryStats } from "./MemoryStats";
import { ProcessList } from "./ProcessList";
import { Uptime } from "./Uptime";

/** Typing starts once the stats are scrolled into view. */
export const SystemStats: React.FC = () => {
  const statsRef = useRef<HTMLDivElement>(null);
  const hasBeenSeen = useHasBeenSeen(statsRef);
  const { cpuUsages, memoryUsage, swapUsage } = useLiveStats();

  return (
    <Panel title="System status">
      <div
        ref={statsRef}
        className="grid grid-cols-1 gap-x-12 gap-y-8 font-mono lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
      >
        <div className="space-y-4">
          <Uptime />
          <CpuStats usages={cpuUsages} startTyping={hasBeenSeen} />
          <MemoryStats memory={memoryUsage} swap={swapUsage} />
        </div>
        <ProcessList startTyping={hasBeenSeen} />
      </div>
    </Panel>
  );
};
