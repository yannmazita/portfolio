// src/features/skills/components/SkillsSection.tsx
import { Meta } from "@/common/components/Meta";
import { Panel } from "@/common/components/Panel";
import { skillsData } from "../utils/skillsData";

export const SkillsSection: React.FC = () => (
  <section className="flex flex-col gap-12">
    <Meta title="Skills" description="A snippet of my technical skills." />

    <h1 className="headline">Technical Proficiency</h1>

    <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2">
      {skillsData().map((category) => (
        <Panel key={category.id} title={category.title}>
          <ul className="divide-y">
            {category.skills.map((skill) => (
              <li key={skill} className="py-2 first:pt-0">
                {skill}
              </li>
            ))}
          </ul>
        </Panel>
      ))}
    </div>
  </section>
);
