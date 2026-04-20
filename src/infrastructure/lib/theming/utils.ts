type ThemeVariant = "dark" | "light";

export const getCurrentTheme = (): ThemeVariant => {
  const html = document.documentElement;

  if (html.classList.contains("dark")) {
    return "dark";
  }

  return "light";
};

export const setTheme = (theme: ThemeVariant) => {
  const html = document.documentElement;

  const current = getCurrentTheme();

  if (current === theme) return;

  html.classList.remove(current);
  html.classList.add(theme);
};
