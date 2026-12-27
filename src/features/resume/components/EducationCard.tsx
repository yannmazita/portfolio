// src/features/resume/components/EducationCard.tsx
import { Card } from "@/common/components/Card";
import { EducationEntry } from "../types";

interface EducationCardProps {
  entry: EducationEntry;
}

export const EducationCard: React.FC<EducationCardProps> = ({ entry }) => {
  return (
    <Card>
      <div className="flex flex-col justify-between gap-x-6 sm:flex-row sm:items-baseline">
        <h3 className="text-sea text-lg leading-snug font-bold">
          {entry.institution}
        </h3>
        <p className="text-muted-foreground shrink-0 font-mono text-sm">
          {entry.period}
        </p>
      </div>
      <div className="flex flex-col justify-between gap-x-6 sm:flex-row sm:items-baseline">
        <h4>{entry.degree}</h4>
        <p className="text-muted-foreground shrink-0 font-mono text-sm">
          {entry.location}
        </p>
      </div>
    </Card>
  );
};
