// src/features/home/components/ProgressBar.tsx
import { cn } from "@/common/shadcn/lib/utils";

interface ProgressBarProps {
  value: number; // Percentage from 0 to 100
  className?: string;
  barColor?: string; // TailwindCSS class
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  className,
  barColor,
}) => {
  const scale = Math.max(0, Math.min(100, value)) / 100;

  return (
    <div
      className={cn(
        "bg-secondary h-2 w-full overflow-hidden rounded-full",
        className,
      )}
    >
      <div
        className={cn(
          "h-full w-full origin-left transition-transform duration-700",
          barColor ?? "bg-sea",
        )}
        style={{ transform: `scaleX(${scale})` }}
      />
    </div>
  );
};
