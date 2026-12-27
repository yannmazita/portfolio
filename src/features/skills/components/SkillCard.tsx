// src/features/skills/components/SkillCard.tsx
import { Card } from "@/common/components/Card";
import { TagList } from "@/common/components/TagList";
import { SkillCategory } from "../types";

interface SkillCardProps {
  category: SkillCategory;
}

export const SkillCard: React.FC<SkillCardProps> = ({ category }) => {
  return (
    <Card className="space-y-4">
      <h2 className="text-lg leading-tight font-semibold tracking-normal">
        {category.title}
      </h2>
      <TagList tags={category.skills} />
    </Card>
  );
};
