import Button from "@/components/ui/Button"
import { formatDateTime } from "@/lib/raffle"
import { cn } from "@/lib/utils"
import { useRafflerStore } from "@/store/rafflerStore"
import { Trash2 } from "lucide-react"

export default function HistoryPanel() {
  const history = useRafflerStore((s) => s.history)
  const clearHistory = useRafflerStore((s) => s.clearHistory)

  return (
    <section className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-4 shadow-[0_14px_0_rgba(0,0,0,0.25)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-display text-xl text-[color:var(--fg)]">Histórico</h2>
          <p className="mt-1 text-sm text-[color:var(--muted)]">
            {history.length === 0 ? "Nenhum sorteio ainda." : `${history.length} registro(s).`}
          </p>
        </div>
        <Button
          size="sm"
          variant="danger"
          disabled={history.length === 0}
          onClick={() => {
            const ok = window.confirm("Limpar o histórico?")
            if (!ok) return
            clearHistory()
          }}
        >
          <Trash2 className="h-4 w-4" />
          Limpar
        </Button>
      </div>

      <div className="mt-4 max-h-[320px] overflow-auto pr-1">
        {history.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[color:var(--line)] p-6 text-sm text-[color:var(--muted)]">
            O histórico aparece aqui depois do primeiro sorteio.
          </div>
        ) : (
          <ul className="grid gap-2">
            {history.map((d) => (
              <li
                key={d.id}
                className="rounded-xl border border-[color:var(--line)] bg-[color:var(--panel-2)] p-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs text-[color:var(--muted)]">
                    {formatDateTime(new Date(d.createdAt))}
                  </div>
                  <div className="text-xs text-[color:var(--muted)]">
                    {d.params.winnersCount} vencedor(es) ·{" "}
                    {d.params.withReplacement ? "com reposição" : "sem reposição"}
                  </div>
                </div>
                <div className={cn("mt-2 flex flex-wrap gap-2")}>
                  {d.winners.map((w, idx) => (
                    <span
                      key={`${d.id}-${idx}`}
                      className="inline-flex items-center rounded-full border border-[color:var(--line)] bg-[color:var(--panel)] px-3 py-1 text-xs text-[color:var(--fg)]"
                    >
                      {w}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

