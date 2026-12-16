import type { Property } from "@/data/properties"
import { round } from "./format"

export const scenarios = ["Conservador", "Base", "Optimista"] as const
export type Scenario = typeof scenarios[number]

export function projection(p:Property, scenario:Scenario = "Base") {
  const capital = p.acquisition + p.improvements + p.closing
  const factor = scenario === "Conservador" ? -1 : scenario === "Optimista" ? 1 : 0
  const occupancy = p.occupancy + (factor < 0 ? -10 : factor * 3)
  const potential = round(p.prices.reduce((a,b) => a+b, 0) * (1 + factor * 0.05))
  const gross = round(potential * occupancy / 100)
  const expenses = p.costs.management + p.costs.reserve + p.costs.operations
  const monthly = round(gross - expenses)
  const annual = round(monthly * 12)
  return { capital, potential, occupancy, gross, expenses, monthly, annual, rate:annual / capital * 100 }
}

export function simulate(p:Property, amount:number, scenario:Scenario = "Base") {
  const estimate = projection(p,scenario)
  const share = amount / estimate.capital
  return { ...estimate, share:share*100, monthlyShare:round(estimate.monthly*share), annualShare:round(estimate.annual*share) }
}
export const projectStages = ["Financiación","Adquisición","Adecuación y mobiliario","Inicio del alquiler"]
