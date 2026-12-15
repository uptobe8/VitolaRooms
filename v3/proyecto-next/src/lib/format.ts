const integer = new Intl.NumberFormat("es-ES", {useGrouping:"always",maximumFractionDigits:0})
const fixed = new Intl.NumberFormat("es-ES", {useGrouping:"always",minimumFractionDigits:2,maximumFractionDigits:2})
const decimal = new Intl.NumberFormat("es-ES",{maximumFractionDigits:1})
export function money(value:number, cents = false) {
  return (cents ? fixed : integer).format(value) + "\u00a0€"
}
export const number = (v:number) => integer.format(v)
export const pct = (value:number) => decimal.format(value) + "\u00a0%"
export const two = (v:number) => String(v).padStart(2, "0")
export const round = (n:number) => Math.round((n + Number.EPSILON) * 100) / 100
