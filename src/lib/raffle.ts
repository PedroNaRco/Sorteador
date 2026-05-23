export type DrawParams = {
  winnersCount: number
  withReplacement: boolean
}

export function normalizeLines(text: string) {
  return text
    .split(/\r?\n/g)
    .map((l) => l.trim())
    .filter(Boolean)
}

export function uniqueNormalized(values: string[]) {
  const seen = new Set<string>()
  const out: string[] = []
  for (const v of values) {
    const key = v.trim()
    if (!key) continue
    const lower = key.toLocaleLowerCase()
    if (seen.has(lower)) continue
    seen.add(lower)
    out.push(key)
  }
  return out
}

function randomInt(maxExclusive: number) {
  if (maxExclusive <= 0) return 0
  const cryptoObj = globalThis.crypto
  if (cryptoObj && "getRandomValues" in cryptoObj) {
    const buf = new Uint32Array(1)
    const limit = Math.floor(0xffffffff / maxExclusive) * maxExclusive
    while (true) {
      cryptoObj.getRandomValues(buf)
      const v = buf[0]
      if (v < limit) return v % maxExclusive
    }
  }
  return Math.floor(Math.random() * maxExclusive)
}

export function drawWinners(items: string[], params: DrawParams) {
  const pool = items.filter((v) => v.trim().length > 0)
  const winnersCount = Math.max(1, Math.floor(params.winnersCount))

  if (!params.withReplacement && winnersCount > pool.length) {
    return { ok: false as const, error: "Não há itens suficientes para sortear sem reposição." }
  }

  if (params.withReplacement) {
    const winners: string[] = []
    for (let i = 0; i < winnersCount; i++) {
      const idx = randomInt(pool.length)
      winners.push(pool[idx])
    }
    return { ok: true as const, winners }
  }

  const available = pool.slice()
  const winners: string[] = []
  for (let i = 0; i < winnersCount; i++) {
    const idx = randomInt(available.length)
    winners.push(available[idx])
    available.splice(idx, 1)
  }
  return { ok: true as const, winners }
}

export function formatDateTime(date: Date) {
  const pad2 = (n: number) => String(n).padStart(2, "0")
  return `${pad2(date.getDate())}/${pad2(date.getMonth() + 1)}/${date.getFullYear()} ${pad2(
    date.getHours(),
  )}:${pad2(date.getMinutes())}`
}
