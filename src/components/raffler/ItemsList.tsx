import Button from "@/components/ui/Button"
import { cn } from "@/lib/utils"
import { useRafflerStore } from "@/store/rafflerStore"
import { Search, Trash2, X } from "lucide-react"
import { useMemo, useState } from "react"

export default function ItemsList() {
  const items = useRafflerStore((s) => s.items)
  const removeItem = useRafflerStore((s) => s.removeItem)
  const clearItems = useRafflerStore((s) => s.clearItems)

  const [q, setQ] = useState("")
  const normalizedQ = q.trim().toLocaleLowerCase()

  const filtered = useMemo(() => {
    if (!normalizedQ) return items
    return items.filter((i) => i.label.toLocaleLowerCase().includes(normalizedQ))
  }, [items, normalizedQ])

  return (
    <section className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-4 shadow-[0_14px_0_rgba(0,0,0,0.25)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-display text-xl text-[color:var(--fg)]">Lista</h2>
          <p className="mt-1 text-sm text-[color:var(--muted)]">
            {items.length} item(ns) no total.
          </p>
        </div>
        <Button
          size="sm"
          variant="danger"
          disabled={items.length === 0}
          onClick={() => {
            const ok = window.confirm("Limpar todos os itens?")
            if (!ok) return
            clearItems()
          }}
        >
          <Trash2 className="h-4 w-4" />
          Limpar
        </Button>
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-xl border border-[color:var(--line)] bg-[color:var(--panel-2)] px-3">
        <Search className="h-4 w-4 text-[color:var(--muted)]" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar..."
          className={cn(
            "h-11 w-full bg-transparent text-sm text-[color:var(--fg)] outline-none placeholder:text-[color:var(--muted)]",
          )}
        />
        {q.trim().length > 0 ? (
          <button
            type="button"
            onClick={() => setQ("")}
            className="rounded-lg p-1 text-[color:var(--muted)] hover:bg-[color:var(--panel)] hover:text-[color:var(--fg)]"
            aria-label="Limpar busca"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      <div className="mt-3 max-h-[340px] overflow-auto pr-1">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[color:var(--line)] p-6 text-sm text-[color:var(--muted)]">
            Nenhum item para mostrar.
          </div>
        ) : (
          <ul className="grid gap-2">
            {filtered.map((item) => (
              <li
                key={item.id}
                className="group flex items-center justify-between gap-3 rounded-xl border border-[color:var(--line)] bg-[color:var(--panel-2)] px-3 py-2"
              >
                <span className="min-w-0 truncate text-sm text-[color:var(--fg)]">
                  {item.label}
                </span>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="rounded-lg p-1 text-[color:var(--muted)] opacity-70 transition hover:bg-[color:var(--panel)] hover:text-[color:var(--fg)] group-hover:opacity-100"
                  aria-label={`Remover ${item.label}`}
                >
                  <X className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

