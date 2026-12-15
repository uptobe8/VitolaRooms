import { notFound } from "next/navigation"
import Image from "@/components/ui/PagesImage"
import { Breadcrumbs,TextLink } from "@/components/ui/Elements"
import { Metrics } from "@/components/dashboard/Modules"
import IncomeChart from "@/components/dashboard/IncomeChart"
import Documents from "@/components/ui/Documents"
import { Figures } from "@/components/opportunities/EconomicTables"
import { investorDocs, findHolding, paymentDate, portfolio } from "@/data/portfolio"
import { detailPath, picture } from "@/data/properties"
import { money,pct } from "@/lib/format"

export function generateStaticParams(){return portfolio.map(h=>({slug:h.p.slug}))}
type Props={params:Promise<{slug:string}>}
export async function generateMetadata({params}:Props){
  return {title:findHolding((await params).slug)?.p.name||"Propiedad"}
}

export default async function Holding({params}:Props){
  const h=findHolding((await params).slug)
  if(!h)notFound()
  const {p,last}=h
  return <>
    <Breadcrumbs items={[{label:"Cartera",href:"/dashboard"},{label:"Mis propiedades",href:"/dashboard/propiedades"},{label:p.name}]}/>
    <div className="dash-property-hero">
      <Image src={picture(p)} alt={p.alt} priority fill sizes="(max-width:1000px) 90vw, 74vw" quality={92}/>
      <div>
        <span>{p.city} · En explotación</span>
        <h1>{p.name}</h1>
        <p>{p.size} m² · {p.prices.length} habitaciones · {pct(h.share)} de participación</p>
        <TextLink href={detailPath(p)}>Ver ficha de proyecto</TextLink>
      </div>
    </div>
    <Metrics holding={h}/>
    <div className="dash-two">
      <IncomeChart history={h.history} title="Tus repartos"/>
      <section className="dash-card">
        <h2>Cierre de noviembre</h2>
        <p className="dash-sub">Vivienda completa · {last.closing}</p>
        <Figures rows={[
          ["Rentas cobradas",money(last.gross,true)],["Gastos y reserva","− "+money(last.expenses,true)],["Beneficio neto",money(last.net,true)],["Tu reparto",money(last.amount,true)]
        ]}/>
      </section>
    </div>
    <div className="dash-two">
      <section className="dash-card holding-note">
        <h2>Seguimiento de la vivienda</h2>
        <p>{last.note}</p>
        <h3>Próximo reparto estimado</h3>
        <p>La previsión para el {paymentDate} es de {money(h.estimated,true)}. La cantidad definitiva depende de los cobros y gastos del mes.</p>
        <TextLink href="/dashboard/rendimientos">Consultar rendimientos</TextLink>
      </section>
      <section className="dash-card">
        <h2>Últimos informes</h2>
        <Documents items={investorDocs.filter(d=>d.slug===p.slug).slice(0,3)}/>
        <TextLink href={"/dashboard/documentacion?inmueble="+p.slug}>Todos los documentos</TextLink>
      </section>
    </div>
  </>
}
