"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { ArrowDownUp, ChevronDown, SearchX, X } from "lucide-react"
import { properties } from "@/data/properties"
import { projection } from "@/lib/economics"
import { type FilterKey, filterKeys, filterOptions, matchOpportunity, normalizeFilters } from "@/lib/filters"
import PropertyCard from "./PropertyCard"

export default function Explorer(){
  const search=useSearchParams()
  const [offline,setOffline]=useState<string|null>(null)
  const filters=normalizeFilters(new URLSearchParams(offline??search.toString()))
  const [order,setOrder]=useState("")
  const filtered=properties.filter(p=>matchOpportunity(p,filters))
  if(order==="rentabilidad")filtered.sort((a,b)=>projection(b).rate-projection(a).rate)
  if(order==="minimo")filtered.sort((a,b)=>a.minimum-b.minimum)
  if(order==="financiado")filtered.sort((a,b)=>b.funded-a.funded)
  const update=(key?:FilterKey,value?:string)=>{
    const params=new URLSearchParams(filters)
    if(!key)filterKeys.forEach(k=>params.delete(k))
    else if(value)params.set(key,value)
    else params.delete(key)
    if(process.env.NEXT_PUBLIC_OFFLINE||location.protocol==="file:"){setOffline(params.toString());return}
    window.history.replaceState(null,"",window.location.pathname+(params.size?"?"+params.toString():""))
  }
  return <section className="wrap explorer" aria-label="Catálogo de oportunidades">
    <div className="filter-bar">
      {filterKeys.map(k=>{
        const {empty,label,options}=filterOptions[k]
        return <label className="filter-select" key={k}>
          <span>{label}</span>
          <select value={filters[k]||""} onChange={e=>update(k,e.target.value)}>
            <option value="">{empty}</option>
            {options.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <ChevronDown size={17}/>
        </label>
      })}
    </div>
    <div className="results-bar">
      <p role="status">{filtered.length} {filtered.length===1?"oportunidad":"oportunidades"}</p>
      {Object.keys(filters).length>0&&<button className="clear-filters" onClick={()=>update()}>Limpiar filtros <X size={15}/></button>}
      <label className="sort"><ArrowDownUp size={16}/><select aria-label="Ordenar por" value={order} onChange={e=>setOrder(e.target.value)}>
        <option value="">Orden recomendado</option>
        <option value="rentabilidad">Mayor rentabilidad</option>
        <option value="minimo">Menor inversión</option>
        <option value="financiado">Mayor financiación</option>
      </select></label>
    </div>
    {filtered.length?
      <div className="property-grid">{filtered.map((p,i)=><PropertyCard key={p.slug} property={p} priority={i<3}/>)}</div>:
      <div className="empty-results"><SearchX/><h2>No hay resultados para estos filtros</h2><p>Prueba con otra ciudad o amplía el importe de inversión.</p><button className="btn primary" onClick={()=>update()}>Ver todas las oportunidades</button></div>}
    <p className="fine-print mt-7">El ingreso mensual corresponde al conjunto de la vivienda tras gastos y reservas, antes de impuestos personales. La rentabilidad anual se calcula sobre el capital total del proyecto.</p>
  </section>
}
