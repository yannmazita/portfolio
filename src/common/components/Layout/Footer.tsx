// src/common/components/Layout/Footer.tsx
import { Link } from "react-router-dom";
import { GITHUB_URL } from "@/common/utils/navigation";

export const Footer: React.FC = () => (
  <footer className="page-column mt-auto pb-11">
    <div className="flex flex-col items-center justify-between gap-4 border-t pt-7 text-center text-[0.9375rem] sm:flex-row sm:text-left">
      <Link
        to="/"
        className="text-[1.4375rem] font-semibold tracking-[-0.03em]"
      >
        mazita.dev
      </Link>

      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="font-mono underline-offset-4 hover:underline"
      >
        GitHub
      </a>

      <p className="text-muted-foreground font-mono text-sm">
        &copy; {new Date().getFullYear()} Yann Mazita
      </p>
    </div>
  </footer>
);
