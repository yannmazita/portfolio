// src/features/resume/components/ResumeSection.tsx
import { Meta } from "@/common/components/Meta";
import { buttonVariants } from "@/common/shadcn/ui/button-variants";
import { getAssetUrl } from "@/common/utils/assets";
import { certificationData } from "../utils/certificationData";
import { educationData } from "../utils/educationData";
import { resumeData } from "../utils/resumeData";
import { CertificationCard } from "./CertificationCard";
import { EducationCard } from "./EducationCard";
import { ResumeEntryCard } from "./ResumeEntryCard";

export const ResumeSection: React.FC = () => {
  return (
    <div className="flex flex-col gap-12">
      <Meta
        title="Resume"
        description="Checkout my resume featuring my work experience, cloud certifications, and education."
      />

      <div className="flex flex-col items-center gap-6 text-center">
        <h1>Resume</h1>
        <a
          href={getAssetUrl("/resume/cv_mazita_yann_09-2026.pdf")}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants()}
        >
          Download PDF
        </a>
      </div>

      <section className="space-y-4">
        <h2>Service Record</h2>
        {resumeData().map((entry) => (
          <ResumeEntryCard key={entry.id} entry={entry} />
        ))}
      </section>

      <section className="space-y-4">
        <h2>Certifications</h2>
        {certificationData().map((entry) => (
          <CertificationCard key={entry.id} entry={entry} />
        ))}
      </section>

      <section className="space-y-4">
        <h2>Formation</h2>
        {educationData().map((entry) => (
          <EducationCard key={entry.id} entry={entry} />
        ))}
      </section>
    </div>
  );
};
