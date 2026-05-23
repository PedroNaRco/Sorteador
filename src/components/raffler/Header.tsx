import Button from "@/components/ui/Button"
import { useTheme } from "@/hooks/useTheme"
import { cn } from "@/lib/utils"
import { Moon, Sun } from "lucide-react"

export default function Header() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <header className="relative">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 className={cn("font-display text-3xl tracking-tight text-[color:var(--fg)]")}>
              Sorteador
            </h1>
            <p className="text-sm text-[color:var(--muted)]">
              sorteios claros, rápidos e com histórico
            </p>
          </div>
        </div>

        <Button
          size="sm"
          variant="ghost"
          className="shrink-0"
          onClick={toggleTheme}
          aria-label={isDark ? "Ativar tema claro" : "Ativar tema escuro"}
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          <span className="hidden sm:inline">{isDark ? "Claro" : "Escuro"}</span>
        </Button>
      </div>

      <div className="mt-6 h-px w-full bg-[linear-gradient(90deg,var(--line),transparent)]" />
    </header>
  )
}

