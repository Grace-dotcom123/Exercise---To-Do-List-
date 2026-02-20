import { useMemo, useState } from "react"
import { Card, CardContent } from "../../components/ui/card"
import { Input } from "../../components/ui/input"
import { Button } from "../../components/ui/button"
import { SearchInput } from "../../components/SearchInput"
import { ThemeToggle } from "../../components/ThemeToggle"
import {
  TodoFilters,
  type FilterStatus,
  type SortOrder,
} from "../../components/TodoFilters"
import { useDarkMode } from "../../hooks/useDarkMode"

type Todo = {
  id: number
  title: string
  completed: boolean
  createdAt: number
}

const INITIAL_TODOS: Todo[] = [
  {
    id: 1,
    title: "Complete online JavaScript course",
    completed: true,
    createdAt: Date.now() - 600000,
  },
  { id: 2, title: "Jog around the park 3x", completed: false, createdAt: Date.now() - 500000 },
  { id: 3, title: "10 minutes meditation", completed: false, createdAt: Date.now() - 400000 },
  { id: 4, title: "Read for 1 hour", completed: false, createdAt: Date.now() - 300000 },
  { id: 5, title: "Pick up groceries", completed: false, createdAt: Date.now() - 200000 },
  {
    id: 6,
    title: "Complete Todo App on Frontend Mentor",
    completed: false,
    createdAt: Date.now() - 100000,
  },
]

export default function Todos() {
  const { theme, toggleDarkMode } = useDarkMode()

  // ===== Data =====
  const [todos, setTodos] = useState<Todo[]>(INITIAL_TODOS)

  // ===== Create =====
  const [newTitle, setNewTitle] = useState("")

  const addTodo = () => {
    const title = newTitle.trim()
    if (!title) return
    const now = Date.now()

    setTodos((prev) => [
      { id: now, title, completed: false, createdAt: now },
      ...prev,
    ])
    setNewTitle("")
  }

  // ===== Update: toggle complete =====
  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  // ===== Delete =====
  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed))
  }

  // ===== Search (debounced via SearchInput) =====
  const [query, setQuery] = useState("")

  // ===== Filter & Sort =====
  const [filter, setFilter] = useState<FilterStatus>("all")
  const [sort, setSort] = useState<SortOrder>("newest")

  // ===== Inline Edit =====
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editingValue, setEditingValue] = useState("")

  const startEdit = (todo: Todo) => {
    setEditingId(todo.id)
    setEditingValue(todo.title)
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditingValue("")
  }

  const commitEdit = () => {
    if (editingId === null) return
    const next = editingValue.trim()
    if (!next) return

    setTodos((prev) => prev.map((t) => (t.id === editingId ? { ...t, title: next } : t)))
    cancelEdit()
  }

  // ===== Derived =====
  const itemsLeft = useMemo(() => todos.filter((t) => !t.completed).length, [todos])

  const visibleTodos = useMemo(() => {
    const q = query.trim().toLowerCase()
    let arr = [...todos]

    // search
    if (q) arr = arr.filter((t) => t.title.toLowerCase().includes(q))

    // filter
    if (filter === "active") arr = arr.filter((t) => !t.completed)
    if (filter === "completed") arr = arr.filter((t) => t.completed)

    // sort by createdAt
    arr.sort((a, b) =>
      sort === "newest" ? b.createdAt - a.createdAt : a.createdAt - b.createdAt
    )

    return arr
  }, [todos, query, filter, sort])

  return (
    <div
      className="
        min-h-screen
        bg-gradient-to-b from-purple-600 to-purple-400
        dark:from-[#1f1b2e] dark:to-[#15121f]
      "
    >
      {/* Header */}
      <div className="max-w-3xl mx-auto px-4 pt-16 pb-10 text-white flex items-center justify-between">
        <h1 className="text-4xl font-bold tracking-[0.3em]">TODO</h1>
        <ThemeToggle theme={theme} onToggle={toggleDarkMode} />
      </div>

      <div className="max-w-3xl mx-auto px-4 -mt-6 space-y-6">
        {/* Search */}
        <SearchInput placeholder="Search..." delay={400} onSearch={setQuery} />

        {/* Add */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            addTodo()
          }}
          className="flex gap-3"
        >
          <Input
            className="h-12 bg-background dark:bg-muted"
            placeholder="Create a new todo..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <Button type="submit" className="h-12 px-6 bg-purple-600 hover:bg-purple-700 text-white">
            Add
          </Button>
        </form>

        {/* List */}
        <Card className="shadow-xl">
          <CardContent className="p-0 divide-y">
            {visibleTodos.length === 0 ? (
              <div className="px-6 py-6 text-muted-foreground">No results</div>
            ) : (
              visibleTodos.map((todo) => (
                <div key={todo.id} className="flex items-center justify-between px-6 py-4">
                  <div className="flex items-center gap-4 min-w-0">
                    {/* Toggle */}
                    <button
                      type="button"
                      onClick={() => toggleTodo(todo.id)}
                      className={`w-5 h-5 rounded-full border shrink-0
                        ${todo.completed ? "bg-purple-600 border-purple-600" : "border-border"}`}
                      aria-label="Toggle complete"
                      title="Toggle complete"
                    />

                    {/* Title */}
                    {editingId === todo.id ? (
                      <input
                        className="bg-transparent outline-none border-b border-border text-foreground w-full max-w-[360px]"
                        value={editingValue}
                        autoFocus
                        onChange={(e) => setEditingValue(e.target.value)}
                        onBlur={commitEdit}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") commitEdit()
                          if (e.key === "Escape") cancelEdit()
                        }}
                      />
                    ) : (
                      <span
                        onDoubleClick={() => startEdit(todo)}
                        className={`cursor-text select-none truncate ${
                          todo.completed ? "line-through text-muted-foreground" : ""
                        }`}
                        title="Double click to edit"
                      >
                        {todo.title}
                      </span>
                    )}
                  </div>

                  {/* Delete */}
                  <button
                    type="button"
                    onClick={() => deleteTodo(todo.id)}
                    className="text-muted-foreground hover:text-foreground shrink-0"
                    aria-label="Delete"
                    title="Delete"
                  >
                    ✕
                  </button>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Bottom Bar (RESPONSIVE + filter tengah) */}
        <div
          className="
            bg-background dark:bg-muted rounded-lg px-6 py-4 shadow
            flex flex-col gap-3
            sm:flex-row sm:items-center
          "
        >
          {/* Left */}
          <span className="text-sm text-muted-foreground sm:w-[140px]">
            {itemsLeft} items left
          </span>

          {/* Middle (filter harus “tengah”) */}
          <div className="sm:flex-1 sm:flex sm:justify-center">
            <TodoFilters
              filter={filter}
              onFilterChange={setFilter}
              sort={sort}
              onSortChange={setSort}
              onClearCompleted={clearCompleted}
            />
          </div>
        </div>

        <p className="text-center text-sm text-muted-foreground pt-4">
          Drag and drop to reorder list
        </p>
      </div>
    </div>
  )
}