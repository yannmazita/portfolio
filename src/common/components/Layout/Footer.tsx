// src/common/components/Layout/Footer.tsx
import { Link } from "react-router-dom";
import { GITHUB_URL } from "@/common/utils/navigation";
import { ThemeButton } from "./ThemeButton";

const LINK_CLASSES =
  "hover:text-foreground py-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";

export const Footer: React.FC = () => (
  <footer className="page-column mt-auto pb-9">
    <div className="flex flex-col items-center justify-between gap-x-8 gap-y-4 border-t pt-6 sm:flex-row sm:items-end">
      <div className="flex flex-col items-center gap-1.5 sm:items-start">
        <Link
          to="/"
          className="text-[1.4375rem] leading-none font-semibold tracking-[-0.03em] focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          mazita.dev
        </Link>
        <p className="caps text-muted-foreground">
          &copy; {new Date().getFullYear()} Yann Mazita
        </p>
      </div>

      <div className="caps text-muted-foreground flex items-center gap-x-6">
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={LINK_CLASSES}
        >
          GitHub
        </a>
        <ThemeButton className={`${LINK_CLASSES} lowercase`} />
      </div>
    </div>
  </footer>
);
