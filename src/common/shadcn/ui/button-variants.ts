// src/common/shadcn/ui/button-variants.ts
import { cva } from "class-variance-authority";

/** The style of a main action. All of them are links here. */
export const buttonVariants = cva(
  "group/button clip-bl bg-primary text-primary-foreground hover:bg-primary/80 font-display inline-flex shrink-0 items-center justify-center tracking-[0.02em] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current",
  {
    variants: {
      size: {
        default: "h-10 gap-2 px-5 text-[0.8125rem]",
        lg: "h-12 gap-3 px-6.5 text-[0.875rem]",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);
