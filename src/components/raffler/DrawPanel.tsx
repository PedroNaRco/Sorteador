import Button from "@/components/ui/Button"
import { cn } from "@/lib/utils"
import { useRafflerStore } from "@/store/rafflerStore"
import { Sparkles } from "lucide-react"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"

type Props = {
  onDrawDone?: () => void
  trigger?: number
  onBusyChange?: (busy: boolean) => void
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export default function DrawPanel({ onDrawDone, trigger, onBusyChange }: Props) {
  const items = useRafflerStore((s) => s.items)
  const winnersCount = useRafflerStore((s) => s.winnersCount)
  const withReplacement = useRafflerStore((s) => s.withReplacement)
  const drawNow = useRafflerStore((s) => s.drawNow)

  const [busy, setBusy] = useState(false)
  const [shuffleText, setShuffleText] = useState("")
  const [error, setError] = useState<string | null>(null)
  const prevTrigger = useRef<number | undefined>(undefined)

  const labels = useMemo(() => items.map((i) => i.label), [items])

  useEffect(() => {
    if (!busy) return
    if (labels.length === 0) return
    const id = window.setInterval(() => {
      const idx = Math.floor(Math.random() * labels.length)
      setShuffleText(labels[idx])
    }, 80)
    return () => window.clearInterval(id)
  }, [busy, labels])

  useEffect(() => {
    onBusyChange?.(busy)
  }, [busy, onBusyChange])

  const canDraw = labels.length > 0 && (withReplacement || winnersCount <= labels.length)

  const runDraw = useCallback(async () => {
    setError(null)
    setBusy(true)
    await sleep(1200)
    const result = drawNow()
    setBusy(false)
    if ("error" in result) {
      setError(result.error)
      return
    }
    onDrawDone?.()
  }, [drawNow, onDrawDone])

  useEffect(() => {
    if (trigger === undefined) return
    if (prevTrigger.current === undefined) {
      prevTrigger.current = trigger
      return
    }
    if (trigger === prevTrigger.current) return
    prevTrigger.current = trigger
    if (!canDraw || busy) return
    void runDraw()
  }, [trigger, canDraw, busy, runDraw])

  return (
    <section className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-4 shadow-[0_14px_0_rgba(0,0,0,0.25)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-display text-xl text-[color:var(--fg)]">Sorteio</h2>
          <p className="mt-1 text-sm text-[color:var(--muted)]">
            {withReplacement
              ? "Com reposição: pode repetir."
              : "Sem reposição: vencedores únicos."}
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-3">
        <div
          className={cn(
            "relative overflow-hidden rounded-xl border border-[color:var(--line)] bg-[color:var(--panel-2)] p-4",
          )}
        >
          <div className="absolute inset-0 opacity-70 [background:radial-gradient(600px_circle_at_20%_10%,rgba(81,255,192,0.12),transparent_60%),radial-gradient(700px_circle_at_80%_70%,rgba(64,170,255,0.12),transparent_55%)]" />
          <div className="relative">
            <div className="text-xs text-[color:var(--muted)]">Prévia</div>
            <div className="mt-2 min-h-[44px] font-display text-3xl leading-none text-[color:var(--fg)]">
              {busy ? shuffleText || "..." : "Pronto."}
            </div>
            <div className="mt-2 text-xs text-[color:var(--muted)]">
              {labels.length} item(ns) · {winnersCount} vencedor(es)
            </div>
          </div>
        </div>

        {error ? (
          <div className="rounded-xl border border-[color:var(--line)] bg-[color:var(--danger-soft)] px-3 py-2 text-sm text-[color:var(--danger-ink)]">
            {error}
          </div>
        ) : null}

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="primary"
            disabled={!canDraw || busy}
            onClick={runDraw}
          >
            <Sparkles className="h-4 w-4" />
            {busy ? "Sorteando..." : "Sortear"}
          </Button>

          <div className="text-xs text-[color:var(--muted)]">
            {!canDraw && labels.length > 0 && !withReplacement
              ? "Aumente os itens ou reduza vencedores."
              : labels.length === 0
                ? "Adicione itens para começar."
                : " "}
          </div>
        </div>
      </div>
    </section>
  )
}
