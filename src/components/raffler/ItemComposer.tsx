import Button from "@/components/ui/Button"
import { cn } from "@/lib/utils"
import { useRafflerStore } from "@/store/rafflerStore"
import { Plus, Upload } from "lucide-react"
import { useMemo, useState } from "react"

export default function ItemComposer() {
  const addItem = useRafflerStore((s) => s.addItem)
  const importItems = useRafflerStore((s) => s.importItems)
  const dedupeOnAdd = useRafflerStore((s) => s.dedupeOnAdd)

  const [value, setValue] = useState("")
  const [bulk, setBulk] = useState("")
  const [lastImportCount, setLastImportCount] = useState<number | null>(null)

  const canAdd = useMemo(() => value.trim().length > 0, [value])
  const canImport = useMemo(() => bulk.trim().length > 0, [bulk])

  return (
    <section className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-4 shadow-[0_14px_0_rgba(0,0,0,0.25)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-display text-xl text-[color:var(--fg)]">Itens</h2>
          <p className="mt-1 text-sm text-[color:var(--muted)]">
            Digite um item e pressione Enter, ou importe uma lista (1 por linha).
          </p>
        </div>
        <div className="text-xs text-[color:var(--muted)]">
          {dedupeOnAdd ? "Sem duplicados" : "Duplicados ok"}
        </div>
      </div>

      <div className="mt-4 grid gap-3">
        <div className="flex gap-2">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "Enter") return
              e.preventDefault()
              if (!canAdd) return
              addItem(value)
              setValue("")
            }}
            placeholder="Ex.: Maria, #42, Cupom-AZUL..."
            className={cn(
              "h-11 w-full rounded-xl border border-[color:var(--line)] bg-[color:var(--panel-2)] px-3 text-sm text-[color:var(--fg)] outline-none placeholder:text-[color:var(--muted)]",
              "focus-visible:ring-2 focus-visible:ring-[color:var(--accent)]",
            )}
          />
          <Button
            variant="primary"
            disabled={!canAdd}
            onClick={() => {
              addItem(value)
              setValue("")
            }}
            aria-label="Adicionar item"
          >
            <Plus className="h-4 w-4" />
            Adicionar
          </Button>
        </div>

        <div className="grid gap-2">
          <textarea
            value={bulk}
            onChange={(e) => setBulk(e.target.value)}
            placeholder={"Cole uma lista aqui (1 por linha)\nEx.:\nAna\nBruno\nCarla"}
            className={cn(
              "min-h-[120px] w-full resize-y rounded-xl border border-[color:var(--line)] bg-[color:var(--panel-2)] p-3 text-sm text-[color:var(--fg)] outline-none placeholder:text-[color:var(--muted)]",
              "focus-visible:ring-2 focus-visible:ring-[color:var(--accent)]",
            )}
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs text-[color:var(--muted)]">
              {lastImportCount === null ? (
                "Dica: espaços extras são removidos automaticamente."
              ) : (
                <span>{lastImportCount} item(ns) importado(s).</span>
              )}
            </div>

            <Button
              size="sm"
              variant="secondary"
              disabled={!canImport}
              onClick={() => {
                const count = importItems(bulk)
                setLastImportCount(count)
                if (count > 0) setBulk("")
              }}
            >
              <Upload className="h-4 w-4" />
              Importar
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

