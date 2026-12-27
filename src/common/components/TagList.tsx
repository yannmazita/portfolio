// src/common/components/TagList.tsx
export const TagList: React.FC<{ tags: string[] }> = ({ tags }) => (
  <ul className="flex flex-wrap gap-2">
    {tags.map((tag) => (
      <li
        key={tag}
        className="bg-secondary text-secondary-foreground rounded-sm px-2 py-0.5 text-xs font-medium"
      >
        {tag}
      </li>
    ))}
  </ul>
);
