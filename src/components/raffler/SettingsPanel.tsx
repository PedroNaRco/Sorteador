import Button from "@/components/ui/Button"
import { cn } from "@/lib/utils"
import { useRafflerStore } from "@/store/rafflerStore"
import { Minus, Plus, Repeat, Shuffle } from "lucide-react"

export default function SettingsPanel() {
  const winnersCount = useRafflerStore((s) => s.winnersCount)
  const withReplacement = useRafflerStore((s) => s.withReplacement)
  const dedupeOnAdd = useRafflerStore((s) => s.dedupeOnAdd)
  const setWinnersCount = useRafflerStore((s) => s.setWinnersCount)
  const toggleWithReplacement = useRafflerStore((s) => s.toggleWithReplacement)
  const toggleDedupeOnAdd = useRafflerStore((s) => s.toggleDedupeOnAdd)

  return (
    <section className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-4 shadow-[0_14px_0_rgba(0,0,0,0.25)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-display text-xl text-[color:var(--fg)]">Regras</h2>
          <p className="mt-1 text-sm text-[color:var(--muted)]">
            Controle quantos vencedores serão sorteados e se pode repetir.
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-4">
        <div className="rounded-xl border border-[color:var(--line)] bg-[color:var(--panel-2)] p-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-medium text-[color:var(--fg)]">Vencedores</div>
              <div className="mt-1 text-xs text-[color:var(--muted)]">Quantidade a sortear</div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => setWinnersCount(winnersCount - 1)}
                disabled={winnersCount <= 1}
                aria-label="Diminuir vencedores"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <div className="min-w-[64px] text-center font-display text-2xl text-[color:var(--fg)]">
                {winnersCount}
              </div>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => setWinnersCount(winnersCount + 1)}
                aria-label="Aumentar vencedores"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="grid gap-2">
          <button
            type="button"
            onClick={toggleWithReplacement}
            className={cn(
              "flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-3 text-left transition",
              "border-[color:var(--line)] bg-[color:var(--panel-2)] hover:bg-[color:var(--panel)]",
            )}
          >
            <div className="flex items-center gap-3">
              {withReplacement ? (
                <Repeat className="h-4 w-4 text-[color:var(--accent)]" />
              ) : (
                <Shuffle className="h-4 w-4 text-[color:var(--muted)]" />
              )}
              <div>
                <div className="text-sm font-medium text-[color:var(--fg)]">
                  {withReplacement ? "Com reposição" : "Sem reposição"}
                </div>
                <div className="mt-1 text-xs text-[color:var(--muted)]">
                  {withReplacement
                    ? "Um mesmo item pode sair mais de uma vez."
                    : "Cada vencedor será único (exige itens suficientes)."}
                </div>
              </div>
            </div>
            <span
              className={cn(
                "inline-flex h-6 w-10 items-center rounded-full border border-[color:var(--line)] p-1 transition",
                withReplacement ? "bg-[color:var(--accent)]" : "bg-[color:var(--panel)]",
              )}
            >
              <span
                className={cn(
                  "h-4 w-4 rounded-full bg-[color:var(--bg)] transition",
                  withReplacement ? "translate-x-4" : "translate-x-0",
                )}
              />
            </span>
          </button>

          <button
            type="button"
            onClick={toggleDedupeOnAdd}
            className={cn(
              "flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-3 text-left transition",
              "border-[color:var(--line)] bg-[color:var(--panel-2)] hover:bg-[color:var(--panel)]",
            )}
          >
            <div>
              <div className="text-sm font-medium text-[color:var(--fg)]">Evitar duplicados</div>
              <div className="mt-1 text-xs text-[color:var(--muted)]">
                {dedupeOnAdd ? "Itens iguais serão ignorados ao adicionar/importar." : "Permite itens repetidos."}
              </div>
            </div>
            <span
              className={cn(
                "inline-flex h-6 w-10 items-center rounded-full border border-[color:var(--line)] p-1 transition",
                dedupeOnAdd ? "bg-[color:var(--accent)]" : "bg-[color:var(--panel)]",
              )}
            >
              <span
                className={cn(
                  "h-4 w-4 rounded-full bg-[color:var(--bg)] transition",
                  dedupeOnAdd ? "translate-x-4" : "translate-x-0",
                )}
              />
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}

