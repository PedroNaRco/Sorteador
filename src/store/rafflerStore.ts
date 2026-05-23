import { create } from "zustand"
import { persist } from "zustand/middleware"
import { drawWinners, uniqueNormalized, type DrawParams, normalizeLines } from "@/lib/raffle"

export type RafflerItem = {
  id: string
  label: string
  createdAt: string
}

export type RafflerDraw = {
  id: string
  createdAt: string
  params: DrawParams
  winners: string[]
}

type RafflerState = {
  items: RafflerItem[]
  history: RafflerDraw[]
  winnersCount: number
  withReplacement: boolean
  dedupeOnAdd: boolean
  currentWinners: string[]

  addItem: (label: string) => void
  importItems: (text: string) => number
  removeItem: (id: string) => void
  clearItems: () => void

  setWinnersCount: (n: number) => void
  toggleWithReplacement: () => void
  toggleDedupeOnAdd: () => void

  drawNow: () => { ok: true; winners: string[] } | { ok: false; error: string }
  undoLastDraw: () => void
  clearHistory: () => void
}

function newId() {
  const c = globalThis.crypto as Crypto | undefined
  if (c && "randomUUID" in c) return c.randomUUID()
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

function normalizeLabel(label: string) {
  return label.replace(/\s+/g, " ").trim()
}

export const useRafflerStore = create<RafflerState>()(
  persist(
    (set, get) => ({
      items: [],
      history: [],
      winnersCount: 1,
      withReplacement: false,
      dedupeOnAdd: true,
      currentWinners: [],

      addItem: (label) => {
        const normalized = normalizeLabel(label)
        if (!normalized) return

        const state = get()
        if (state.dedupeOnAdd) {
          const exists = state.items.some(
            (i) => i.label.toLocaleLowerCase() === normalized.toLocaleLowerCase(),
          )
          if (exists) return
        }

        set((s) => ({
          items: [
            { id: newId(), label: normalized, createdAt: new Date().toISOString() },
            ...s.items,
          ],
        }))
      },

      importItems: (text) => {
        const lines = normalizeLines(text).map(normalizeLabel)
        const state = get()
        const labels = state.dedupeOnAdd ? uniqueNormalized(lines) : lines.filter(Boolean)

        const existing = new Set(state.items.map((i) => i.label.toLocaleLowerCase()))
        const toAdd = labels.filter((l) =>
          state.dedupeOnAdd ? !existing.has(l.toLocaleLowerCase()) : true,
        )

        if (toAdd.length === 0) return 0
        const now = new Date().toISOString()

        set((s) => ({
          items: [
            ...toAdd.map((label) => ({ id: newId(), label, createdAt: now })),
            ...s.items,
          ],
        }))

        return toAdd.length
      },

      removeItem: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      clearItems: () => set({ items: [], currentWinners: [] }),

      setWinnersCount: (n) => set({ winnersCount: Math.max(1, Math.floor(n || 1)) }),
      toggleWithReplacement: () => set((s) => ({ withReplacement: !s.withReplacement })),
      toggleDedupeOnAdd: () => set((s) => ({ dedupeOnAdd: !s.dedupeOnAdd })),

      drawNow: () => {
        const state = get()
        const labels = state.items.map((i) => i.label)
        const result = drawWinners(labels, {
          winnersCount: state.winnersCount,
          withReplacement: state.withReplacement,
        })

        if (!result.ok) return result

        const draw: RafflerDraw = {
          id: newId(),
          createdAt: new Date().toISOString(),
          params: { winnersCount: state.winnersCount, withReplacement: state.withReplacement },
          winners: result.winners,
        }

        set((s) => ({
          history: [draw, ...s.history],
          currentWinners: result.winners,
        }))

        return { ok: true as const, winners: result.winners }
      },

      undoLastDraw: () => {
        set((s) => {
          const nextHistory = s.history.slice(1)
          const nextWinners = nextHistory[0]?.winners ?? []
          return { history: nextHistory, currentWinners: nextWinners }
        })
      },

      clearHistory: () => set({ history: [], currentWinners: [] }),
    }),
    {
      name: "raffler",
      partialize: (s) => ({
        items: s.items,
        history: s.history,
        winnersCount: s.winnersCount,
        withReplacement: s.withReplacement,
        dedupeOnAdd: s.dedupeOnAdd,
        currentWinners: s.currentWinners,
      }),
    },
  ),
)
