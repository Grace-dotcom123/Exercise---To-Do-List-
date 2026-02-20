import { useEffect, useState } from "react"
import { Input } from "./ui/input"

type Props = {
  placeholder?: string
  delay?: number
  onSearch: (value: string) => void
}

export function SearchInput({
  placeholder = "Search...",
  delay = 400,
  onSearch,
}: Props) {
  const [value, setValue] = useState("")

  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearch(value)
    }, delay)

    return () => clearTimeout(timeout)
  }, [value, delay, onSearch])

  return (
    <Input
      placeholder={placeholder}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      className="h-12 bg-background dark:bg-muted"
    />
  )
}
