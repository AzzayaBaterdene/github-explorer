import { createContext, use, useEffect, useMemo, useState } from "react";

// What it's for: the component that owns the theme, starts it correctly, puts it on <html>, and broadcasts theme and toggleTheme to everything inside it.
// Why it's needed: context is only a channel; something has to fill it. Without a provider, there's no theme state, no data-theme, and nothing remembers the user's choice.

// ② The two allowed themes. A typo like "drak" is a red underline.
export type Theme = "light" | "dark";

// ③ What gets shared: the current theme + a function to flip it
type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

// ④ The channel (a radio frequency). null = "nobody is broadcasting yet"
const ThemeContext = createContext<ThemeContextValue | null>(null);

// ⑤ "Which theme do we start with?" A normal function, not a hook.
function initialTheme(): Theme {
  try {
    // ⑤a The user picked one before? Use it, but only if it's a valid word.
    const theme = localStorage.getItem("theme");
    if (theme === "light" || theme === "dark") return theme;
  } catch {
    // storage blocked: skip to the OS setting below
  }
  // ⑤b Otherwise copy the computer's dark/light setting
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

// ⑥ The provider: a component that wraps the whole app. children = everything inside it.
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // ⑦ The memory: React keeps the current theme.
  //    () => initialTheme() = work out the starting theme ONCE, on the first render.
  const [theme, setTheme] = useState<Theme>(() => initialTheme());

  // ⑧ Paint the page: whenever theme changes, set <html data-theme="…">.
  //    The CSS from Step 1 sees it and switches every colour.
  //    An effect, because <html> is outside React.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // ⑨ The package that gets shared. useMemo keeps the SAME package
  //    until theme changes, so readers don't re-render for nothing.
  //   const value = { items, dispatch };
  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () => {
        const next = theme === "dark" ? "light" : "dark"; // ⑨a decide the next theme
        setTheme(next); // ⑨b tell React → re-render → ⑧ repaints the page
        try {
          localStorage.setItem("theme", next); // ⑨c remember it for the next visit
        } catch {
          // storage blocked or full: the theme still switches, it just isn't remembered
        }
      },
    }),
    [theme],
  );

  // ⑩ Broadcast it: everything inside children can now read value
  return <ThemeContext value={value}>{children}</ThemeContext>;
}

export function useTheme(): ThemeContextValue {
  const ctx = use(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
