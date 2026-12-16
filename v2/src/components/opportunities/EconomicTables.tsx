import type { Property } from "@/data/properties"
import { money,pct } from "@/lib/format"
import { projection } from "@/lib/economics"

export function Figures({rows}:{rows:[string,string][]}){
  return <dl className="figures">
    {rows.map(([term,value])=><div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}
  </dl>
}
export function EconomicTables({property:p}:{property:Property}){
  const {capital,potential,gross,monthly,annual,rate}=projection(p)
  return <div className="economic-tables">
    <div>
      <h3>Inversión inicial</h3>
      <Figures rows={[
        ["Compra de la vivienda",money(p.acquisition)],
        ["Adecuación y equipamiento",money(p.improvements)],
        ["Impuestos y gastos de compra",money(p.closing)],
        ["Capital del proyecto",money(capital)]
      ]}/>
      <h3>Resultado anual</h3>
      <Figures rows={[["Beneficio estimado",money(annual)],["Rentabilidad neta estimada",pct(rate)]]}/>
    </div>
    <div>
      <h3>Operativa mensual</h3>
      <Figures rows={[
        ["Alquiler a plena ocupación",money(potential)],
        ["Ocupación prevista",pct(p.occupancy)],
        ["Ingresos por alquiler",money(gross)],
        ["Suministros, comunidad y seguros","− "+money(p.costs.operations)],
        ["Gestión integral","− "+money(p.costs.management)],
        ["Reserva de mantenimiento","− "+money(p.costs.reserve)],
        ["Beneficio distribuible estimado",money(monthly)]
      ]}/>
    </div>
  </div>
}
