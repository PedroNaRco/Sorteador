import { describe, expect, it } from "vitest"
import { drawWinners, normalizeLines, uniqueNormalized } from "@/lib/raffle"

describe("normalizeLines", () => {
  it("remove vazios e trim", () => {
    expect(normalizeLines("  a  \n\nb\r\n  \n")).toEqual(["a", "b"])
  })
})

describe("uniqueNormalized", () => {
  it("remove duplicados ignorando caixa", () => {
    expect(uniqueNormalized([" Ana ", "ana", "ANA", "Bruno", " bruno "])).toEqual(["Ana", "Bruno"])
  })
})

describe("drawWinners", () => {
  it("falha quando não há itens suficientes sem reposição", () => {
    const r = drawWinners(["a", "b"], { winnersCount: 3, withReplacement: false })
    expect(r.ok).toBe(false)
  })

  it("retorna a quantidade pedida com reposição", () => {
    const r = drawWinners(["a", "b"], { winnersCount: 5, withReplacement: true })
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.winners).toHaveLength(5)
    expect(r.winners.every((w) => ["a", "b"].includes(w))).toBe(true)
  })

  it("retorna vencedores únicos sem reposição", () => {
    const r = drawWinners(["a", "b", "c", "d"], { winnersCount: 3, withReplacement: false })
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(new Set(r.winners).size).toBe(r.winners.length)
    expect(r.winners.every((w) => ["a", "b", "c", "d"].includes(w))).toBe(true)
  })
})

