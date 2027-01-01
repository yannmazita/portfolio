// src/features/resume/components/ResumeSection.tsx
import { Arrow } from "@/common/components/Arrow";
import { Meta } from "@/common/components/Meta";
import { Panel } from "@/common/components/Panel";
import { buttonVariants } from "@/common/shadcn/ui/button-variants";
import { getAssetUrl } from "@/common/utils/assets";
import { certificationData } from "../utils/certificationData";
import { educationData } from "../utils/educationData";
import { resumeData } from "../utils/resumeData";
import { DescriptionList } from "./DescriptionList";
import { EntryRow } from "./EntryRow";

export const ResumeSection: React.FC = () => (
  <div className="flex flex-col gap-12">
    <Meta
      title="Resume"
      description="Checkout my resume featuring my work experience, cloud certifications, and education."
    />

    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
      <h1 className="headline">Resume</h1>
      <a
        href={getAssetUrl("/resume/cv_mazita_yann_12-2026.pdf")}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonVariants()}
      >
        Download PDF
        <Arrow />
      </a>
    </div>

    <Panel title="Service Record">
      {resumeData().map((entry) => (
        <EntryRow
          key={entry.id}
          title={entry.company}
          subtitle={entry.role}
          period={entry.period}
          location={entry.location}
        >
          <DescriptionList points={entry.description} />
        </EntryRow>
      ))}
    </Panel>

    <Panel title="Certifications">
      {certificationData().map((entry) => (
        <EntryRow
          key={entry.id}
          title={`${entry.issuer} Certified - ${entry.name}`}
          period={entry.period}
        >
          {entry.credentialId && (
            <p className="text-muted-foreground mt-1.5 text-sm break-all">
              Credential ID: {entry.credentialId}
            </p>
          )}
          <DescriptionList points={entry.description} />
        </EntryRow>
      ))}
    </Panel>

    <Panel title="Formation">
      {educationData().map((entry) => (
        <EntryRow
          key={entry.id}
          title={entry.institution}
          subtitle={entry.degree}
          period={entry.period}
          location={entry.location}
        />
      ))}
    </Panel>
  </div>
);
