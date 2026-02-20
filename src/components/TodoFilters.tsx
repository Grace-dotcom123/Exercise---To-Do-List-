import { Button } from "./ui/button"

export type FilterStatus = "all" | "active" | "completed"
export type SortOrder = "newest" | "oldest"

type Props = {
  filter: FilterStatus
  onFilterChange: (v: FilterStatus) => void
  sort: SortOrder
  onSortChange: (v: SortOrder) => void
  onClearCompleted: () => void
}

export function TodoFilters({
  filter,
  onFilterChange,
  sort,
  onSortChange,
  onClearCompleted,
}: Props) {
  const base =
    "text-sm transition-colors hover:text-foreground"
  const active =
    "text-purple-600 dark:text-purple-300 font-semibold"

  return (
    <div className="w-full flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      {/* Tengah: Filter buttons (dibuat center) */}
      <div className="order-2 sm:order-1 flex-1 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => onFilterChange("all")}
          className={`${base} ${filter === "all" ? active : "text-muted-foreground"}`}
        >
          All
        </button>
        <button
          type="button"
          onClick={() => onFilterChange("active")}
          className={`${base} ${filter === "active" ? active : "text-muted-foreground"}`}
        >
          Active
        </button>
        <button
          type="button"
          onClick={() => onFilterChange("completed")}
          className={`${base} ${filter === "completed" ? active : "text-muted-foreground"}`}
        >
          Completed
        </button>
      </div>

      {/* Kanan: Sort + Clear */}
      <div className="order-3 sm:order-2 flex items-center justify-between sm:justify-end gap-3">
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortOrder)}
          className="h-9 rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-xs outline-none
                     focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
        </select>

        <Button
          type="button"
          variant="ghost"
          className="text-muted-foreground hover:text-foreground"
          onClick={onClearCompleted}
        >
          Clear Completed
        </Button>
      </div>
    </div>
  )
}