// src/features/skills/components/SkillCard.tsx
import { Card } from "@/common/components/Card";
import { TagList } from "@/common/components/TagList";
import { SkillCategory } from "../types";

interface SkillCardProps {
  category: SkillCategory;
}

export const SkillCard: React.FC<SkillCardProps> = ({ category }) => {
  return (
    <Card className="h-full space-y-4">
      <h2 className="text-sea text-lg leading-tight">{category.title}</h2>
      <TagList tags={category.skills} />
    </Card>
  );
};
