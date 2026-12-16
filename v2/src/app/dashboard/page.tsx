import { Greeting } from "@/components/dashboard/InvestorShell"
import IncomeChart from "@/components/dashboard/IncomeChart"
import { DashHeading, HoldingTile, Metrics, Upcoming } from "@/components/dashboard/Modules"
import Documents from "@/components/ui/Documents"
import { investorDocs, monthlyHistory, portfolio, reportDate } from "@/data/portfolio"

export const metadata={title:"Resumen de cartera"}
export default function Summary(){
  return <>
    <div className="dash-intro"><div><Greeting/><p>Resumen de tu cartera a {reportDate}.</p></div></div>
    <Metrics/>
    <div className="dash-two">
      <IncomeChart history={monthlyHistory}/>
      <Upcoming/>
    </div>
    <div className="dash-two">
      <section className="dash-card">
        <DashHeading title="Mis propiedades" href="/dashboard/propiedades" action="Ver todas"/>
        <div className="holding-grid compact-grid">{portfolio.map(h=><HoldingTile key={h.p.slug} holding={h} small/>)}</div>
      </section>
      <section className="dash-card">
        <DashHeading title="Documentos recientes" href="/dashboard/documentacion" action="Ver todos"/>
        <Documents items={investorDocs.slice(0,3)}/>
      </section>
    </div>
  </>
}
