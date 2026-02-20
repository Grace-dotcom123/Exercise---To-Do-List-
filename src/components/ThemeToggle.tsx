import { Button } from "./ui/button"
import type { Theme } from "../hooks/useDarkMode"

interface Props {
  theme: Theme
  onToggle: () => void
}

export function ThemeToggle({ theme, onToggle }: Props) {
  const isDark = theme === "dark"

  return (
    <Button
      size="icon"
      variant="ghost"
      onClick={onToggle}
      className="text-white hover:bg-white/10"
      aria-label="Toggle theme"
      title={isDark ? "Switch to light" : "Switch to dark"}
    >
      {isDark ? "☀️" : "🌙"}
    </Button>
  )
}
