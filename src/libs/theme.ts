export type Theme = "dark" | "light";

export function applyTheme(theme: Theme): void {
  const root = document.documentElement;

  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

export function getSystemTheme(): Theme {
  if (typeof matchMedia !== "function") return "light";

  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
