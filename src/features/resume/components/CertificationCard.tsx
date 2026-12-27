// src/features/resume/components/CertificationCard.tsx
import { Card } from "@/common/components/Card";
import { CertificationEntry } from "../types";
import { DescriptionList } from "./DescriptionList";

interface CertificationCardProps {
  entry: CertificationEntry;
}

export const CertificationCard: React.FC<CertificationCardProps> = ({
  entry,
}) => {
  return (
    <Card>
      <div className="flex flex-col justify-between gap-x-6 sm:flex-row sm:items-baseline">
        <h3 className="text-sea text-lg leading-snug font-bold">
          {entry.issuer} Certified - {entry.name}
        </h3>
        <p className="text-muted-foreground shrink-0 font-mono text-sm">
          {entry.period}
        </p>
      </div>
      {entry.credentialId && (
        <p className="text-muted-foreground mt-1 text-sm break-all">
          Credential ID: {entry.credentialId}
        </p>
      )}
      <DescriptionList points={entry.description} />
    </Card>
  );
};
