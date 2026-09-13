const whole = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const compact = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1 })
const count = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

export function formatMoney(value: number) {
  return Math.abs(value) >= 10_000 ? compact.format(value) : whole.format(value)
}

export function formatCount(value: number) {
  return count.format(value)
}
