// src/common/components/TagList.tsx
import { cn } from "@/common/shadcn/lib/utils";

interface TagListProps {
  tags: string[];
  className?: string;
}

/** Small labels in a row. Give it other directions with `className`. */
export const TagList: React.FC<TagListProps> = ({ tags, className }) => (
  <ul
    className={cn(
      "caps text-muted-foreground flex flex-wrap gap-x-5 gap-y-2.5",
      className,
    )}
  >
    {tags.map((tag) => (
      <li key={tag}>{tag}</li>
    ))}
  </ul>
);
