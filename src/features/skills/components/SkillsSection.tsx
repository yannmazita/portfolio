// src/features/skills/components/SkillsSection.tsx
import { Meta } from "@/common/components/Meta";
import { skillsData } from "../utils/skillsData";
import { SkillCard } from "./SkillCard";

export const SkillsSection: React.FC = () => {
  return (
    <section className="flex flex-col gap-10">
      <Meta title="Skills" description="A snippet of my technical skills." />

      <h1 className="text-center">Technical Proficiency</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {skillsData().map((category) => (
          <SkillCard key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
};
