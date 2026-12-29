// src/features/home/components/HeroSection.tsx
import { Link } from "react-router-dom";
import { useMediaQuery } from "@/common/hooks/useMediaQuery";
import { buttonVariants } from "@/common/shadcn/ui/button-variants";
import { useTypewriter } from "../hooks/useTypewriter";
import { Globe } from "./Globe";
import { Terminal } from "./Terminal";
import { TypedText } from "./TypedText";

const GREETING = "Hello, friend.";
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
    <section className="flex flex-col items-center gap-5 text-center">
      <Terminal
        lines={prefersReducedMotion ? TYPING_SEQUENCE : typewriter.displayLines}
        isComplete={isConnected}
        className="text-muted-foreground w-[27ch] font-mono text-sm"
      />
      <h1 aria-label={GREETING} className="normal-case">
        <TypedText text={GREETING} start={isConnected} />
      </h1>
      <Globe isStormy={isConnected} />
      <p className="max-w-xl text-lg text-balance">
        I&apos;m Yann Mazita, somewhere between full-stack and DevOps. I build
        and run my own products, from code to infrastructure.
      </p>
      <p className="text-muted-foreground max-w-xl text-balance">
        Right now I&apos;m learning Rust, and working with AI agents across
        coding, debugging and infrastructure.
      </p>
      <Link to="/projects" className={buttonVariants({ size: "lg" })}>
        Explore my projects
        <span
          aria-hidden="true"
          className="transition-transform duration-200 group-hover/button:translate-x-1"
        >
          →
        </span>
      </Link>
    </section>
  );
};
