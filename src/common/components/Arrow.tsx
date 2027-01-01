// src/common/components/Arrow.tsx

/** Follows the text of a main action and steps forward when its button is hovered. */
export const Arrow: React.FC = () => (
  <span
    aria-hidden="true"
    className="arrow-mark transition-transform duration-200 group-hover/button:translate-x-1"
  />
);
