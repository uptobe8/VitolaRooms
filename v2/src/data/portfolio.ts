import { properties, type Property } from "./properties"
import { money, round } from "@/lib/format"
import { projection } from "@/lib/economics"

const months=["Diciembre","Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre"]
const closingDates=["31 dic 2025","31 ene 2026","28 feb 2026","31 mar 2026","30 abr 2026","31 may 2026","30 jun 2026","31 jul 2026","31 ago 2026","30 sep 2026","31 oct 2026","30 nov 2026"]
const paymentDates=["05 ene 2026","05 feb 2026","05 mar 2026","06 abr 2026","05 may 2026","05 jun 2026","06 jul 2026","05 ago 2026","07 sep 2026","05 oct 2026","05 nov 2026","07 dic 2026"]
export const reportDate="30 de noviembre de 2026"
export const paymentDate="5 de enero de 2027"

function holding(p:Property, capital:number, occupancies:number[], differences:number[], notes:Record<number,string>){
  const base=projection(p)
  const share=capital/base.capital
  const history=occupancies.map((occupancy,i)=>{
    const gross=round(base.potential*occupancy/100)
    const expenses=round(base.expenses+differences[i])
    const net=round(gross-expenses)
    const amount=round(net*share)
    const year=i===0?"2025":"2026"
    return {i,month:months[i],year,closing:closingDates[i],payment:paymentDates[i],
      label:months[i]+" "+year,gross,expenses,net,occupancy,amount,
      note:notes[i]||"Se han revisado los cobros, los gastos ordinarios y la reserva de mantenimiento del mes."}
  })
  const total=round(history.reduce((sum,h)=>sum+h.amount,0))
  return {p,capital,share:share*100,history,total,last:history.at(-1)!,estimated:round(base.monthly*share),yearYield:total/capital*100}
}
const operating=properties.filter(p=>p.state==="En explotación")
export const portfolio=[
  holding(operating[0],21600,[84,88,92,91,95,96,98,90,93,97,96,99],[76,54,30,87,56,31,0,124,39,0,86,19],{
    0:"Se completa la primera ronda de entradas. El coste de preparación incluye limpieza adicional.",
    7:"Se ha revisado la instalación de climatización durante el cambio de dos residentes.",
    10:"Se ha sustituido una pieza del lavavajillas y revisado el desagüe de la cocina.",
    11:"Cinco habitaciones se han mantenido ocupadas todo el mes. La sexta ha tenido dos días de transición entre contratos."
  }),
  holding(operating[1],10400,[79,87,90,95,93,96,95,91,88,94,97,96],[28,78,27,0,105,24,51,28,98,10,75,14],{
    0:"La comercialización ha comenzado de forma escalonada tras la entrega de las habitaciones.",
    8:"El cambio de curso ha dejado varias habitaciones libres. Se ha revisado el mobiliario antes de las nuevas entradas.",
    10:"Se ha ajustado la carpintería de la galería y completado el inventario de las habitaciones.",
    11:"Las cinco habitaciones están ocupadas al cierre. Un cambio de contrato ha supuesto seis días de vacancia en el mes."
  })
]
export type Holding=typeof portfolio[number]
export const findHolding=(slug:string)=>portfolio.find(h=>h.p.slug===slug)
export const dashboardDetail=(h:Holding)=>"/dashboard/propiedades/"+h.p.slug
export const totalCapital=portfolio.reduce((v,h)=>v+h.capital,0)
export const totalIncome=round(portfolio.reduce((v,h)=>v+h.total,0))
export const totalEstimated=round(portfolio.reduce((v,h)=>v+h.estimated,0))
export const monthlyHistory=portfolio[0].history.map((h,i)=>{
  const amount=round(portfolio.reduce((v,item)=>v+item.history[i].amount,0))
  const occupancy=round(portfolio.reduce((v,item)=>v+item.history[i].occupancy,0)/portfolio.length)
  return {i,label:h.label,month:h.month,year:h.year,amount,occupancy,payment:h.payment,closing:h.closing}
})
export const lastMonth=monthlyHistory.at(-1)!
export const priorMonth=monthlyHistory.at(-2)!
export const statistics={
  change:(lastMonth.amount-priorMonth.amount)/priorMonth.amount*100,
  annual:totalIncome/totalCapital*100
}
export const investorDocs=monthlyHistory.slice().reverse().flatMap(({i,label,closing})=>
  portfolio.map(h=>({
    id:h.p.slug+"-"+i,title:"Informe de "+h.p.name,subtitle:label+" · "+money(h.history[i].amount,true),
    href:`/documentos/${h.p.slug}/informe-${i}`,slug:h.p.slug,period:i,closing
  }))
)
