// src/common/components/Card.tsx
import { cn } from "@/common/shadcn/lib/utils";

export const Card: React.FC<React.ComponentProps<"article">> = ({
  className,
  ...props
}) => (
  <article
    className={cn(
      "bg-card text-card-foreground clip-bl-border border p-5",
      className,
    )}
    {...props}
  />
);
