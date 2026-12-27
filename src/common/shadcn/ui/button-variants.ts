// src/common/shadcn/ui/button-variants.ts
import { cva } from "class-variance-authority";

/** Button styles, for both buttons and links that look like buttons. */
export const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center font-mono text-sm font-bold uppercase whitespace-nowrap transition-colors select-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "clip-bl bg-primary text-primary-foreground hover:bg-sea hover:text-background",
        secondary: "clip-bl bg-sea text-background hover:bg-primary",
        ghost: "hover:bg-accent hover:text-accent-foreground",
      },
      size: {
        default: "h-10 gap-2 px-5",
        lg: "h-12 gap-2.5 px-6.5 text-[1.0625rem]",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);
