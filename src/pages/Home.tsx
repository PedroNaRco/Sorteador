import DrawPanel from "@/components/raffler/DrawPanel"
import Header from "@/components/raffler/Header"
import HistoryPanel from "@/components/raffler/HistoryPanel"
import ItemComposer from "@/components/raffler/ItemComposer"
import ItemsList from "@/components/raffler/ItemsList"
import SettingsPanel from "@/components/raffler/SettingsPanel"
import WinnersCard from "@/components/raffler/WinnersCard"
import { useState } from "react"

export default function Home() {
  const [drawTrigger, setDrawTrigger] = useState(0)
  const [drawBusy, setDrawBusy] = useState(false)

  const requestDraw = () => {
    document.getElementById("draw")?.scrollIntoView({ behavior: "smooth", block: "start" })
    setDrawTrigger((v) => v + 1)
  }

  return (
    <div className="min-h-dvh bg-[color:var(--bg)] text-[color:var(--fg)]">
      <div className="pointer-events-none fixed inset-0 opacity-60 [background:radial-gradient(900px_circle_at_10%_10%,rgba(81,255,192,0.12),transparent_55%),radial-gradient(900px_circle_at_90%_40%,rgba(64,170,255,0.10),transparent_55%),radial-gradient(700px_circle_at_40%_90%,rgba(255,120,120,0.10),transparent_60%)]" />
      <div className="pointer-events-none fixed inset-0 opacity-[0.08] [background:repeating-linear-gradient(0deg,rgba(255,255,255,0.9)_0px,rgba(255,255,255,0.9)_1px,transparent_1px,transparent_6px)] dark:opacity-[0.06]" />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-8">
        <div className="grid gap-6">
          <div className="rounded-3xl border border-[color:var(--line)] bg-[color:var(--shell)] p-5 shadow-[0_18px_0_rgba(0,0,0,0.25)]">
            <div className="grid gap-6">
              <div className="grid gap-6">
                <Header />
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <div className="grid gap-6">
                  <ItemComposer />
                  <ItemsList />
                </div>
                <div className="grid gap-6">
                  <SettingsPanel />
                  <div id="draw">
                    <DrawPanel
                      trigger={drawTrigger}
                      onBusyChange={setDrawBusy}
                      onDrawDone={() =>
                        document.getElementById("winners")?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        })
                      }
                    />
                  </div>
                  <div id="winners">
                    <WinnersCard busy={drawBusy} onReroll={requestDraw} />
                  </div>
                </div>
              </div>

              <HistoryPanel />
            </div>
          </div>

          <footer className="text-xs text-[color:var(--muted)]">
            Nada é enviado para servidores: itens e histórico ficam apenas no seu navegador.
          </footer>
        </div>
      </div>
    </div>
  )
}
