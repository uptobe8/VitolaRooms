import { properties, states, type Property } from "@/data/properties"
import { projection } from "./economics"
import { money,pct } from "./format"

export const filterOptions = {
  ciudad: {label:"Ciudad",empty:"Todas las ciudades",options:[...new Set(properties.map(p=>p.city))].sort().map(v=>({label:v,value:v}))},
  minimo: {label:"Inversión mínima",empty:"Cualquier importe",options:[500,1000,2500].map(v=>({label:"Hasta " + money(v),value:String(v)}))},
  retorno: {label:"Rentabilidad estimada",empty:"Cualquier rentabilidad",options:[7,7.5,8].map(v=>({label:"Desde " + pct(v),value:String(v)}))},
  estado: {label:"Estado",empty:"Todos los estados",options:states.map(v=>({label:v,value:String(v)}))}
}
export type FilterKey = keyof typeof filterOptions
export const filterKeys = Object.keys(filterOptions) as FilterKey[]
export type Filters = Partial<Record<FilterKey,string>>

export function normalizeFilters(search:URLSearchParams) {
  const filters:Filters = {}
  filterKeys.forEach(k=>{
    const value = search.get(k)
    if(value && filterOptions[k].options.some(o=>o.value===value))filters[k]=value
  })
  return filters
}

export function matchOpportunity(p:Property, f:Filters) {
  return (!f.ciudad||p.city===f.ciudad)&&
    (!f.minimo||p.minimum<=Number(f.minimo))&&
    (!f.retorno||Math.round(projection(p).rate*10)/10>=Number(f.retorno))&&
    (!f.estado||p.state===f.estado)
}
