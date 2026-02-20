import { useEffect, useState } from "react"

export type Theme = "light" | "dark"

function getInitialTheme(): Theme {
  const saved = localStorage.getItem("theme") as Theme | null
  if (saved === "light" || saved === "dark") return saved

  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches
  return prefersDark ? "dark" : "light"
}

export function useDarkMode() {
  const [theme, setTheme] = useState<Theme>(() => getInitialTheme())

  useEffect(() => {
    const root = document.documentElement // <html>
    root.classList.toggle("dark", theme === "dark")
    localStorage.setItem("theme", theme)
  }, [theme])

  const toggleDarkMode = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"))
  }

  return { theme, setTheme, toggleDarkMode }
}
