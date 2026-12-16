import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, MapPin, BedDouble, Scan } from "lucide-react"
import { picture, detailPath, type Property } from "@/data/properties"
import { money,pct } from "@/lib/format"
import { projection } from "@/lib/economics"

export function Status({property:p}:{property:Property}) {
  return <span className={`property-state ${p.state==="Abierta"?"available":""}`}><i/>Simulación · {p.state}</span>
}
export function Funding({property:p}:{property:Property}) {
  return <div className="funding">
    <div><span>Financiación simulada</span><strong>{pct(p.funded)}</strong></div>
    <div role="meter" aria-valuenow={p.funded} aria-valuemax={100} aria-valuemin={0} aria-label="Capital financiado"><i style={{width:p.funded+"%"}}/></div>
  </div>
}
export default function PropertyCard({property:p,priority=false}:{property:Property,priority?:boolean}) {
  const {rate,monthly}=projection(p)
  return <article className="property-card">
    <Link href={detailPath(p)} aria-label={"Ver oportunidad de Vitola Rooms en " + p.name}>
      <div className="card-photo">
        <Image src={picture(p)} alt={p.alt} quality={88} fill sizes="(max-width:680px) 90vw, (max-width:1100px) 45vw, 31vw" priority={priority}/>
        <Status property={p}/><span className="icon-btn"><ArrowUpRight/></span>
      </div>
      <div className="card-content">
        <div className="card-city"><MapPin/>{p.city}</div>
        <h3>{p.name}</h3>
        <div className="card-meta"><span><Scan/>{p.size} m²</span><span><BedDouble/>{p.prices.length} habitaciones</span></div>
        <dl className="card-values">
          <div><dt>Inversión mínima</dt><dd>{money(p.minimum)}</dd></div>
          <div><dt>Rentabilidad est.</dt><dd className="text-lime">{pct(rate)} <span>anual</span></dd></div>
        </dl>
        <div className="card-income"><span>Ingreso neto estimado</span><strong>{money(monthly)}/mes</strong></div>
        <Funding property={p}/>
      </div>
    </Link>
  </article>
}
