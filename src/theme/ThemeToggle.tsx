import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const label =
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={label}
      className="rounded-card border border-control bg-surface px-3 py-1.5 text-text hover:bg-bg"
      aria-label={label}
    >
      {theme === "dark" ? "☀️" : "🌙"}
      {label}
    </button>
  );
}
