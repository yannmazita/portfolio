// src/features/resume/components/DescriptionList.tsx
export const DescriptionList: React.FC<{ points: string[] }> = ({ points }) => (
  <ul className="marker:text-sea mt-4 list-disc space-y-2 border-t pt-4 pl-4 text-[0.9375rem]">
    {points.map((point) => (
      <li key={point}>{point}</li>
    ))}
  </ul>
);
