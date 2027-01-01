// src/common/components/Layout/NavigationBar.tsx
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Logo } from "@/common/components/Logo";
import { navigationItems } from "@/common/utils/navigation";

/** Labels in capitals. A square stands in front of the current one. */
const NavLinks: React.FC = () =>
  navigationItems.map((item) => (
    <NavLink
      key={item.id}
      to={item.path}
      end={item.path === "/"}
      className="caps marked text-muted-foreground hover:text-foreground aria-[current]:text-foreground flex h-13 items-center px-2.5 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current max-sm:border-b max-sm:px-0 max-sm:text-[0.8125rem] sm:h-10"
    >
      {item.name}
    </NavLink>
  ));

export const NavigationBar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className="bg-background sticky top-0 z-40 w-full"
      onKeyDown={(event) => {
        if (event.key === "Escape") closeMenu();
      }}
    >
      <div className="page-column">
        <div className="flex h-18 items-center justify-between gap-6 border-b">
          <Logo />
          <nav
            aria-label="Main"
            className="-mr-2.5 hidden items-center gap-x-1 sm:flex"
          >
            <NavLinks />
          </nav>
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            className="caps hover:text-foreground z-50 flex h-12 cursor-pointer items-center pl-4 text-[0.75rem] transition-colors focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current sm:hidden"
          >
            {isMenuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <nav
          aria-label="Main"
          className="bg-background fixed inset-0 z-40 flex flex-col items-center justify-center-safe overflow-y-auto px-4 py-20 sm:hidden"
          onClick={closeMenu}
        >
          <div className="flex w-full max-w-xs flex-col">
            <NavLinks />
          </div>
        </nav>
      )}
    </header>
  );
};
