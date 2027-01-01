// src/common/components/Panel.tsx
import { cn } from "@/common/shadcn/lib/utils";

interface PanelProps {
  title: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

/**
 * A part of a page. Its title stands on the bracket, the rest hangs below. It
 * draws itself when it appears.
 */
export const Panel: React.FC<PanelProps> = ({ title, className, children }) => (
  <section className={cn("panel-reveal", className)}>
    <h2 className="bracket">{title}</h2>
    <div className="pt-4 pl-3.5">{children}</div>
  </section>
);
