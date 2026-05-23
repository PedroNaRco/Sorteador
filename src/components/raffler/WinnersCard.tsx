import Button from "@/components/ui/Button"
import { cn } from "@/lib/utils"
import { useRafflerStore } from "@/store/rafflerStore"
import { Check, Copy, RotateCcw } from "lucide-react"
import { useMemo, useState } from "react"

type Props = {
  onReroll: () => void
  busy?: boolean
}

export default function WinnersCard({ onReroll, busy }: Props) {
  const winners = useRafflerStore((s) => s.currentWinners)
  const history = useRafflerStore((s) => s.history)
  const undoLastDraw = useRafflerStore((s) => s.undoLastDraw)

  const [copied, setCopied] = useState(false)
  const canUndo = history.length > 0

  const copyText = useMemo(() => winners.join("\n"), [winners])

  if (winners.length === 0) {
    return (
      <section className="rounded-2xl border border-dashed border-[color:var(--line)] bg-[color:var(--panel)] p-4">
        <h2 className="font-display text-xl text-[color:var(--fg)]">Resultado</h2>
        <p className="mt-2 text-sm text-[color:var(--muted)]">
          Quando você sortear, os vencedores aparecem aqui.
        </p>
      </section>
    )
  }

  return (
    <section className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-4 shadow-[0_14px_0_rgba(0,0,0,0.25)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-display text-xl text-[color:var(--fg)]">Vencedores</h2>
          <p className="mt-1 text-sm text-[color:var(--muted)]">
            Copie o resultado ou sorteie novamente.
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-[color:var(--line)] bg-[radial-gradient(800px_circle_at_20%_20%,rgba(81,255,192,0.18),transparent_60%),radial-gradient(900px_circle_at_80%_60%,rgba(64,170,255,0.16),transparent_55%),var(--panel-2)] p-4">
        <ol className="grid gap-2">
          {winners.map((w, idx) => (
            <li
              key={`${idx}-${w}`}
              className={cn(
                "flex items-center justify-between gap-3 rounded-xl border border-[color:var(--line)] bg-[color:var(--panel)] px-3 py-3",
              )}
            >
              <div className="min-w-0">
                <div className="text-xs text-[color:var(--muted)]">#{idx + 1}</div>
                <div className="truncate font-display text-2xl leading-none text-[color:var(--fg)]">
                  {w}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          variant="secondary"
          disabled={busy}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(copyText)
              setCopied(true)
              window.setTimeout(() => setCopied(false), 1200)
            } catch {
              window.prompt("Copie o resultado:", copyText)
            }
          }}
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copiado" : "Copiar"}
        </Button>

        <Button variant="primary" disabled={busy} onClick={onReroll}>
          <RotateCcw className="h-4 w-4" />
          Sortear novamente
        </Button>

        <Button
          variant="ghost"
          disabled={busy || !canUndo}
          onClick={() => {
            undoLastDraw()
          }}
        >
          Desfazer
        </Button>
      </div>
    </section>
  )
}

