// src/features/resume/components/DescriptionList.tsx
export const DescriptionList: React.FC<{ points: string[] }> = ({ points }) => (
  <ul className="marker:text-sea text-muted-foreground mt-3 list-[square] space-y-2 pl-4 text-[0.9375rem]">
    {points.map((point) => (
      <li key={point}>{point}</li>
    ))}
  </ul>
);
