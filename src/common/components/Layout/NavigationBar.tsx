// src/common/components/Layout/NavigationBar.tsx
import { Link, NavLink } from "react-router-dom";
import { ThemeButton } from "@/common/components/Layout/ThemeButton";
import { cn } from "@/common/shadcn/lib/utils";
import { navigationItems } from "@/common/utils/navigation";

export const NavigationBar: React.FC = () => (
  <header className="bg-background sticky top-0 z-40 w-full">
    <div className="page-column">
      {/* On phones the links wrap to a second row, below the logo. */}
      <div className="flex flex-wrap items-center gap-x-9 gap-y-1 border-b py-3 text-[0.9375rem] sm:h-18 sm:py-0">
        <Link
          to="/"
          className="mr-auto text-[1.75rem] font-semibold tracking-[-0.03em]"
        >
          mazita.dev
        </Link>

        <nav
          aria-label="Main"
          className="order-last flex w-full justify-between gap-x-9 py-1 sm:order-none sm:w-auto sm:py-0"
        >
          {navigationItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                cn(
                  "decoration-1 underline-offset-8 hover:underline",
                  isActive && "underline",
                )
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <ThemeButton />
      </div>
    </div>
  </header>
);
