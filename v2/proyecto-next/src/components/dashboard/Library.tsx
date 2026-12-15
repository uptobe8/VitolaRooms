"use client"

import {useState} from "react"
import {ChevronDown} from "lucide-react"
import Documents from "@/components/ui/Documents"
import { investorDocs, monthlyHistory, portfolio, findHolding } from "@/data/portfolio"
import { projectDocuments } from "@/lib/documents"

export default function Library({initial}:{initial?:string}){
  const [slug,setSlug]=useState(findHolding(initial||"")?.p.slug||"")
  const [period,setPeriod]=useState("")
  const [tab,setTab]=useState(0)
  const reports=investorDocs.filter(d=>(!slug||d.slug===slug)&&(!period||String(d.period)===period))
  const files=portfolio.filter(h=>!slug||h.p.slug===slug).flatMap(({p})=>projectDocuments(p).map(d=>({...d,id:p.slug+d.id,subtitle:p.name+" · "+p.city})))
  return <>
    <div className="dash-controls">
      <div className="library-tabs" role="group" aria-label="Tipo de documento">
        {["Informes mensuales","Proyectos"].map((t,i)=><button onClick={()=>setTab(i)} aria-pressed={i===tab} key={t}>{t}</button>)}
      </div>
      <label className="select-shell">
        <select aria-label="Filtrar por vivienda" value={slug} onChange={e=>setSlug(e.target.value)}>
          <option value="">Todas las propiedades</option>
          {portfolio.map(h=><option key={h.p.slug} value={h.p.slug}>{h.p.name}</option>)}
        </select><ChevronDown/>
      </label>
      {tab===0&&<label className="select-shell">
        <select aria-label="Filtrar por mes" value={period} onChange={e=>setPeriod(e.target.value)}>
          <option value="">Todos los meses</option>
          {[...monthlyHistory].reverse().map(m=><option key={m.i} value={m.i}>{m.label}</option>)}
        </select><ChevronDown/>
      </label>}
    </div>
    <section className="dash-card doc-library">
      <div className="dash-card-head"><h2>{tab?"Documentos del proyecto":"Informes de explotación"}</h2><span role="status">{tab?files.length:reports.length} PDF</span></div>
      <Documents items={tab?files:reports}/>
    </section>
  </>
}
