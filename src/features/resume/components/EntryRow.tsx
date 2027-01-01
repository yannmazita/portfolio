// src/features/resume/components/EntryRow.tsx
interface EntryRowProps {
  title: string;
  subtitle?: string;
  period: string;
  location?: string;
  children?: React.ReactNode;
}

/** One entry of a resume section: when and where, then what. */
export const EntryRow: React.FC<EntryRowProps> = ({
  title,
  subtitle,
  period,
  location,
  children,
}) => (
  <article className="grid gap-x-8 gap-y-3 border-t py-6 first:border-t-0 first:pt-1 last:pb-0 md:grid-cols-[14rem_1fr]">
    <div className="caps text-muted-foreground space-y-1.5 text-balance md:pt-1">
      <p>{period}</p>
      {location && <p>{location}</p>}
    </div>
    <div>
      <h3 className="font-display text-[0.9375rem] leading-snug tracking-[0.01em]">
        {title}
      </h3>
      {subtitle && <h4 className="mt-1.5">{subtitle}</h4>}
      {children}
    </div>
  </article>
);
