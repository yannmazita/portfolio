// src/features/home/components/HeroSection.tsx
import { Link } from "react-router-dom";
import { Arrow } from "@/common/components/Arrow";
import { Panel } from "@/common/components/Panel";
import { useMediaQuery } from "@/common/hooks/useMediaQuery";
import { cn } from "@/common/shadcn/lib/utils";
import { buttonVariants } from "@/common/shadcn/ui/button-variants";
import { useTypewriter } from "../hooks/useTypewriter";
import { Globe } from "./Globe";
import { Terminal } from "./Terminal";

const TYPING_SEQUENCE: string[] = [
  "Connecting to console...",
  "Authenticating...",
  "Connection established.",
];

/** The terminal connects, greets the visitor, and the storm starts. */
export const HeroSection: React.FC = () => {
  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)",
  );
  const typewriter = useTypewriter(TYPING_SEQUENCE, {
    speed: 30,
    lineDelay: 100,
  });
  const isConnected = prefersReducedMotion || typewriter.isComplete;

  return (
    <div className="flex flex-col gap-8">
      {/* As on mazita.world: the headline at the foot of the picture. */}
      <div className="grid gap-x-10 gap-y-6 md:grid-cols-[1fr_minmax(0,27rem)] md:grid-rows-[auto_1fr]">
        <Terminal
          lines={
            prefersReducedMotion ? TYPING_SEQUENCE : typewriter.displayLines
          }
          isComplete={isConnected}
          className="text-muted-foreground font-mono text-sm"
        />
        <div className="bg-secondary clip-bl picture-reveal flex aspect-[4/3] items-center justify-center md:col-start-2 md:row-span-2 md:row-start-1">
          <Globe isStormy={isConnected} />
        </div>
        {/* The headline draws itself once it gets its class. */}
        <h1
          className={cn("md:self-end", isConnected ? "headline" : "opacity-0")}
        >
          Hello, friend.
        </h1>
      </div>

      <Panel title="Yann Mazita">
        <p className="max-w-xl text-lg text-balance">
          Somewhere between full-stack and DevOps. I build and run my own
          products, from code to infrastructure.
        </p>
        <p className="text-muted-foreground mt-3 max-w-xl text-balance">
          Right now I&apos;m learning Rust, and working with AI agents across
          coding, debugging and infrastructure.
        </p>
        <Link
          to="/projects"
          className={cn(buttonVariants({ size: "lg" }), "mt-6")}
        >
          Explore my projects
          <Arrow />
        </Link>
      </Panel>
    </div>
  );
};
