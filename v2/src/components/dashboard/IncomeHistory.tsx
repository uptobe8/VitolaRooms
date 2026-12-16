"use client"

import {useState} from "react"
import { Download, ChevronDown } from "lucide-react"
import {findHolding, monthlyHistory, portfolio, statistics, totalIncome } from "@/data/portfolio"
import { money,pct } from "@/lib/format"
import { DashIntro } from "./Modules"
import IncomeChart from "./IncomeChart"

const csvNumber=(value:number)=>value.toFixed(2).replace(".",",")
export default function IncomeHistory(){
  const [filter,setFilter]=useState("")
  const holding=findHolding(filter)
  const rows=holding?.history??monthlyHistory
  const active=holding?[holding]:portfolio
  const total=holding?.total??totalIncome
  const csvRows=[
    ["Periodo","Fecha de abono",...active.map(h=>h.p.name+" (EUR)"),"Total (EUR)"],
    ...rows.map(r=>[r.label,r.payment,...active.map(h=>csvNumber(h.history[r.i].amount)),csvNumber(r.amount)])
  ]
  const csv=csvRows.map(row=>row.join(";")).join("\r\n")
  return <>
    <DashIntro title="Rendimientos" action={<a className="btn secondary" href={"data:text/csv;charset=utf-8,"+encodeURIComponent("\uFEFF"+csv)} download={`rendimientos-${filter||"cartera"}.csv`}>Descargar CSV<Download/></a>}>
      Repartos de diciembre de 2025 a noviembre de 2026.
    </DashIntro>
    <div className="dash-controls">
      <label className="select-shell">
        <select aria-label="Filtrar rendimientos por vivienda" value={filter} onChange={e=>setFilter(e.target.value)}>
          <option value="">Todas las propiedades</option>
          {portfolio.map(h=><option key={h.p.slug} value={h.p.slug}>{h.p.name}</option>)}
        </select><ChevronDown/>
      </label>
    </div>
    <div className="dash-two">
      <IncomeChart history={rows} title="Ingresos mensuales"/>
      <section className="dash-card income-summary">
        <h2>Últimos 12 meses</h2>
        <dl>
          <div><dt>Importe recibido</dt><dd>{money(total,true)}</dd></div>
          <div><dt>Media mensual</dt><dd>{money(total/12,true)}</dd></div>
          <div><dt>Rendimiento sobre el capital</dt><dd>{pct(holding?.yearYield??statistics.annual)}</dd></div>
        </dl>
      </section>
    </div>
    <section className="dash-card payment-history">
      <h2>Historial de pagos</h2>
      <div className="payment-table">
        <table>
          <thead><tr><th>Periodo</th><th>Abono</th>{active.map(h=><th key={h.p.slug}>{h.p.name}</th>)}<th>Total</th></tr></thead>
          <tbody>{[...rows].reverse().map(r=><tr key={r.i}>
            <th scope="row">{r.label}</th><td data-label="Abono">{r.payment}</td>
            {active.map(h=><td key={h.p.slug} data-label={h.p.name}>{money(h.history[r.i].amount,true)}</td>)}
            <td data-label="Total">{money(r.amount,true)}</td>
          </tr>)}</tbody>
        </table>
      </div>
    </section>
  </>
}
