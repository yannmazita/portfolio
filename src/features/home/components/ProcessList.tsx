import { PROCESS_LIST } from "../utils/stats-data";
import { TypedText } from "./TypedText";

/**
 * @interface ProcessListProps
 * @field startTyping - When true, the typing animation will begin.
 */
interface ProcessListProps {
  startTyping: boolean;
}

export const ProcessList: React.FC<ProcessListProps> = ({ startTyping }) => {
  return (
    <div className="text-xs">
      {/* Header */}
      <div className="bg-secondary text-secondary-foreground flex rounded-sm px-2 py-1 font-semibold">
        <span className="w-16">PID</span>
        <span className="hidden w-16 sm:inline-block">USER</span>
        <span className="w-12 text-right">CPU%</span>
        <span className="hidden w-12 text-right sm:inline-block">MEM%</span>
        <span className="flex-1 pl-4">COMMAND</span>
      </div>

      {/* Rows */}
      <div className="space-y-0.5 pt-1">
        {PROCESS_LIST.map((proc) => (
          <div key={proc.pid} className="hover:bg-muted flex rounded-sm px-2">
            <span className="w-16">{proc.pid}</span>
            <span className="text-sea hidden w-16 sm:inline-block">
              {proc.user}
            </span>
            <span className="w-12 text-right">{proc.cpu.toFixed(1)}</span>
            <span className="hidden w-12 text-right sm:inline-block">
              {proc.mem.toFixed(1)}
            </span>
            <span className="text-muted-foreground flex-1 truncate pl-4">
              <TypedText text={proc.command} start={startTyping} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
