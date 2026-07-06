export function formatNumber(value) {
  if (value === undefined || value === null) return '0'
  return Math.round(value).toLocaleString('en-IN')
}

export function formatDecimal(value, digits = 1) {
  if (value === undefined || value === null) return '0'
  return Number(value).toFixed(digits)
}

export function formatCurrency(value) {
  return `₹${Number(value).toLocaleString('en-IN')}`
}
