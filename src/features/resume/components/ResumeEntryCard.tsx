// src/features/resume/components/ResumeEntryCard.tsx
import { Card } from "@/common/components/Card";
import { ResumeEntry } from "../types";
import { DescriptionList } from "./DescriptionList";

interface ResumeEntryCardProps {
  entry: ResumeEntry;
}

export const ResumeEntryCard: React.FC<ResumeEntryCardProps> = ({ entry }) => {
  return (
    <Card>
      <div className="flex flex-col justify-between gap-x-6 sm:flex-row sm:items-baseline">
        <h3 className="text-sea text-lg leading-snug font-bold">
          {entry.company}
        </h3>
        <p className="text-muted-foreground shrink-0 font-mono text-sm">
          {entry.period}
        </p>
      </div>
      <div className="flex flex-col justify-between gap-x-6 sm:flex-row sm:items-baseline">
        <h4>{entry.role}</h4>
        <p className="text-muted-foreground shrink-0 font-mono text-sm">
          {entry.location}
        </p>
      </div>
      <DescriptionList points={entry.description} />
    </Card>
  );
};
