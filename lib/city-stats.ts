// Market snapshot for a city page, computed only from the listings on the site (no invented figures).

export interface StatInput {
  types: string[]
  gross_size: number | null
  price: number | null
  rent_price: number | null
  deal_type: string | null
  hide_price: boolean | null
}

export interface CityStats {
  types: [string, number][]          // most common first
  minSize: number | null
  maxSize: number | null
  rentPerSqm: number | null          // median monthly ₪/m², needs MIN_SAMPLE listings
  salePerSqm: number | null          // median ₪/m², needs MIN_SAMPLE listings
}

const MIN_SAMPLE = 3

function median(xs: number[]): number | null {
  if (xs.length < MIN_SAMPLE) return null
  const s = [...xs].sort((a, b) => a - b)
  const m = Math.floor(s.length / 2)
  return Math.round(s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2)
}

export function cityStats(items: StatInput[]): CityStats {
  const counts = new Map<string, number>()
  for (const it of items) for (const t of new Set(it.types)) counts.set(t, (counts.get(t) ?? 0) + 1)

  const sizes = items.map(i => i.gross_size).filter((n): n is number => !!n && n > 0)
  const priced = items.filter(i => !i.hide_price && i.gross_size && i.gross_size > 0)
  const rent = priced.filter(i => i.deal_type?.includes('השכרה') && i.rent_price).map(i => i.rent_price! / i.gross_size!)
  const sale = priced.filter(i => i.deal_type?.includes('מכירה') && i.price).map(i => i.price! / i.gross_size!)

  return {
    types: [...counts].sort((a, b) => b[1] - a[1]),
    minSize: sizes.length ? Math.min(...sizes) : null,
    maxSize: sizes.length ? Math.max(...sizes) : null,
    rentPerSqm: median(rent),
    salePerSqm: median(sale),
  }
}
