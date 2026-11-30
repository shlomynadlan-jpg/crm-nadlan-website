import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cityStats, type StatInput } from './city-stats.ts'

const item = (o: Partial<StatInput>): StatInput =>
  ({ types: ['משרדים'], gross_size: 100, price: null, rent_price: null, deal_type: 'השכרה', hide_price: false, ...o })

test('types counted per listing, most common first; size range', () => {
  const s = cityStats([item({ types: ['משרדים', 'משרדים'] }), item({ types: ['מחסן'], gross_size: 400 }), item({ gross_size: null })])
  assert.deepEqual(s.types, [['משרדים', 2], ['מחסן', 1]])
  assert.equal(s.minSize, 100)
  assert.equal(s.maxSize, 400)
})

test('median ₪/m² needs 3 priced listings and skips hide_price', () => {
  const rents = [5000, 6000, 8000].map(r => item({ rent_price: r }))
  assert.equal(cityStats(rents).rentPerSqm, 60)
  assert.equal(cityStats([...rents.slice(0, 2), item({ rent_price: 9000, hide_price: true })]).rentPerSqm, null)
  assert.equal(cityStats(rents).salePerSqm, null)
})
