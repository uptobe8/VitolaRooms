import Image from "@/components/ui/PagesImage"
import Link from "next/link"
import { ArrowUpRight, ArrowRight, Building2, CircleDollarSign, ChartNoAxesCombined, DoorOpen, MapPin, Wallet } from "lucide-react"
import { portfolio, paymentDate, totalEstimated, dashboardDetail, totalCapital, lastMonth, type Holding } from "@/data/portfolio"
import { money, pct } from "@/lib/format"
import { picture } from "@/data/properties"
import type {ReactNode} from "react"

export function DashIntro({title,children,action}:{title:string,children:ReactNode,action?:ReactNode}){
  return <div className="dash-intro"><div><h1>{title}</h1><p>{children}</p></div>{action}</div>
}

export function DashHeading({title,href,action}:{title:string,href:string,action:string}){
  return <div className="dash-card-head"><h2>{title}</h2><Link className="text-link" href={href}>{action}<ArrowRight/></Link></div>
}

export function Metrics({holding:h}:{holding?:Holding}){
  const data=[
    {label:"Capital invertido",value:money(h?.capital??totalCapital),icon:Wallet},
    {label:"Ingreso mensual",value:money(h?.last.amount??lastMonth.amount,true),icon:CircleDollarSign},
    h?{label:"Rendimiento anual",value:pct(h.yearYield),icon:ChartNoAxesCombined}:{label:"Propiedades activas",value:portfolio.length,icon:Building2},
    {label:h?"Ocupación del mes":"Ocupación media",value:pct(h?.last.occupancy??lastMonth.occupancy),icon:DoorOpen}
  ]
  return <dl className="dash-metrics">{data.map(({label,value,icon:Icon})=><div key={label}>
    <dt><Icon/>{label}</dt><dd>{value}</dd>
  </div>)}</dl>
}
export function Upcoming(){
  return <section className="dash-card upcoming">
    <div className="dash-card-head"><h2>Próximos pagos</h2></div>
    <div className="chart-caption"><strong>{money(totalEstimated,true)}</strong><span>Estimados</span></div>
    <p>{paymentDate}</p>
    <ul>{portfolio.map(h=><li key={h.p.slug}>
      <Link href={dashboardDetail(h)}>
        <Image alt="" width={50} height={46} src={picture(h.p)}/>
        <span>{h.p.name}<small>{h.p.city}</small></span><strong>{money(h.estimated,true)}</strong>
      </Link>
    </li>)}</ul>
    <Link href="/dashboard/rendimientos" className="text-link">Ver rendimientos<ArrowRight/></Link>
  </section>
}

export function HoldingTile({holding:h,small=false}:{holding:Holding,small?:boolean}){
  return <Link href={dashboardDetail(h)} className={`holding-tile ${small?"compact":""}`}>
    <div className="holding-image"><Image fill quality={88} sizes={small?"(max-width:680px) 90vw, 23vw":"(max-width:680px) 90vw, 40vw"} src={picture(h.p)} alt={h.p.alt}/>
      <span className="icon-btn"><ArrowUpRight size={17}/></span>
    </div>
    <div className="holding-content">
      <span className="card-city"><MapPin/>{h.p.city}</span>
      <h3>{h.p.name}</h3>
      <dl>
        <div><dt>Invertido</dt><dd>{money(h.capital)}</dd></div>
        <div><dt>Último reparto</dt><dd>{money(h.last.amount,true)}</dd></div>
        {!small&&<><div><dt>Ocupación</dt><dd>{pct(h.last.occupancy)}</dd></div><div><dt>Participación</dt><dd>{pct(h.share)}</dd></div></>}
      </dl>
    </div>
  </Link>
}
