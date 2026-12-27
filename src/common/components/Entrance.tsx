// src/common/components/Entrance.tsx
interface EntranceProps {
  /** The position in the sequence: later items appear later. */
  index: number;
  children: React.ReactNode;
}

const STAGGER_MS = 60;

/** Drops its content into place when the page opens. */
export const Entrance: React.FC<EntranceProps> = ({ index, children }) => (
  <div
    className="animate-in fade-in slide-in-from-top-6 fill-mode-backwards duration-300"
    style={{ animationDelay: `${index * STAGGER_MS}ms` }}
  >
    {children}
  </div>
);
