import { SearchForm } from "../components/SearchForm";
import { NavLink, Outlet } from "react-router";
import { ThemeToggle } from "../theme/ThemeToggle";

const USING_MOCKS = import.meta.env.VITE_MOCKS === "true";

// One container style for the header, main and footer: centred, capped width, side padding.
// No fixed widths, so the layout can shrink on small screens.
const container = "mx-auto w-full max-w-5xl px-4 sm:px-6";

export default function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border bg-surface">
        <div
          className={`${container} flex flex-wrap items-center gap-x-6 gap-y-3 py-4`}
        >
          <h1 className="text-2xl font-semibold tracking-tight">
            GitHub Explorer by Azzaya
          </h1>

          <nav aria-label="Main">
            {/* Styled from aria-current, so what users see matches what screen readers hear */}
            <NavLink
              to="/"
              className="rounded-md px-2 py-1 text-muted underline-offset-4 hover:text-text aria-[current=page]:font-semibold aria-[current=page]:text-text aria-[current=page]:underline"
            >
              Home
            </NavLink>
            <NavLink
              to="/favourites"
              className="rounded-md px-2 py-1 text-muted underline-offset-4 hover:text-text aria-[current=page]:font-semibold aria-[current=page]:text-text aria-[current=page]:underline"
            >
              Favourites
            </NavLink>
          </nav>

          <SearchForm />
          {USING_MOCKS && (
            <span className="rounded-full border border-warning bg-warning-soft px-2.5 py-0.5 text-xs font-medium text-warning">
              Mock data
            </span>
          )}
          <ThemeToggle />
        </div>
      </header>

      <main className={`${container} flex flex-1 flex-col gap-6 py-6`}>
        <Outlet />
      </main>

      <footer className="border-t border-border">
        <div className={`${container} py-4 text-sm text-muted`}>
          Data from the{" "}
          <a
            href="https://docs.github.com/en/rest"
            className="underline underline-offset-2 hover:text-text"
          >
            GitHub REST API
          </a>
          .
        </div>
      </footer>
    </div>
  );
}
