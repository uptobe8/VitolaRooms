"use client"
import { useEffect, useRef, useState, type CSSProperties } from "react"
import Link from "next/link"
import { ArrowRight, BedDouble, Box, CalendarDays, ChartNoAxesCombined, ChevronLeft, ChevronRight, CirclePlay, Coins, House, ShieldCheck } from "lucide-react"
import type { Property } from "@/data/properties"
import { projection } from "@/lib/economics"
import { money,pct } from "@/lib/format"

import { StageSelector } from "../three/Stages"
const claims=[
  [House,"Activos reales","Viviendas seleccionadas por su ubicación y demanda."],
  [Box,"Transformación de valor","Redistribución, diseño y home staging profesional."],
  [CalendarDays,"Ingresos recurrentes","Reparto mensual del beneficio disponible."],
  [ShieldCheck,"Gestión integral","Desde la adecuación hasta el alquiler y mantenimiento."]
] as const
const cuts=[111,111,111,57,-11]
const clamp=(v:number)=>Math.max(0,Math.min(4,v))
export default function Hero({property:p}:{property:Property}){
  const [stage,setStage]=useState(4)
  const [cut,setCut]=useState(36)
  const [drag,setDrag]=useState(false)
  const box=useRef<HTMLDivElement>(null)
  const choose=(i:number)=>{setDrag(false);setStage(i);setCut(cuts[i])}
  useEffect(()=>{
    const el=box.current
    if(!el)return
    let at=0,delta=0
    const wheel=(e:WheelEvent)=>{
      if(e.ctrlKey||Math.abs(e.deltaY)<1)return
      const next=clamp(stage+Math.sign(e.deltaY))
      if(next===stage)return
      e.preventDefault()
      delta+=e.deltaY
      if(Math.abs(delta)>30&&performance.now()-at>320){
        choose(next);delta=0;at=performance.now()
      }
    }
    el.addEventListener("wheel",wheel,{passive:false})
    return ()=>el.removeEventListener("wheel",wheel)
  },[stage])
  const {rate,monthly}=projection(p)
  const stats=[
    [BedDouble,"Habitaciones",p.prices.length],
    [ChartNoAxesCombined,"Rentabilidad estimada",pct(rate)],
    [Coins,"Ingreso mensual estimado",money(monthly,true).replace(/,00/,"")],
    [null,"Ocupación prevista",pct(p.occupancy)]
  ] as const
  const split=Math.min(96,Math.max(4,cut))
  return <section className="hero">
    <div className="hero-room">
      <div className="hero-intro">
        <p className="eyebrow">Inversión inmobiliaria inteligente</p>
        <h1>Transformamos<br/> viviendas en activos<br/> <mark>rentables.</mark></h1>
        <p>Seleccionamos, transformamos y gestionamos viviendas para el alquiler por habitaciones. Participa en activos inmobiliarios y accede a los rendimientos que genere cada propiedad.</p>
        <div className="hero-cta">
          <Link className="btn primary" href="/oportunidades">Ver oportunidades <ArrowRight/></Link>
          <Link className="btn secondary" href="/como-funciona">Cómo funciona <CirclePlay/></Link>
        </div>
      </div>
      <div className="construction" ref={box} data-phase={stage} data-drag={drag} style={{"--cut":cut+"%","--split":split+"%"} as CSSProperties}>
        <div className="render-stack">
          <div className="existing-render"/>
          <div className="finished-render"><div/></div>
          <svg className="work-layers" viewBox="0 0 1122 785" aria-hidden="true">
            <g className="survey" fill="#cdf36c" fillOpacity=".16" stroke="#fff" strokeWidth="3" strokeDasharray="9 5">
              <path d="M66 248L958 19L1109 327L147 580Z"/>
              <path d="M745 78L846 315M563 132L642 368M380 178L448 409"/>
            </g>
            {[[745,78,846,315],[563,132,642,368],[380,178,448,409]].map(([x,y,a,b],i)=><g key={x} className="built-wall" style={{"--offset":(i-1)*65+25+"px","--delay":i*85+"ms"} as CSSProperties}>
              <polygon points={`${x},${y} ${a},${b} ${a+5},${b+49} ${x+3},${y+52}`} fill="#b9a489"/>
              <polygon points={`${x},${y} ${x+10},${y-3} ${a+10},${b-3} ${a},${b}`} fill="#fffdf3"/>
              <polygon points={`${a},${b} ${a+10},${b-3} ${a+15},${b+46} ${a+5},${b+49}`} fill="#dfcebb"/>
            </g>)}
          </svg>
        </div>
        <div className="cut-grip"><span><ChevronLeft/><ChevronRight/></span></div>
        <input aria-label="Comparar vivienda original y resultado final" type="range" min={0} max={100} value={Math.max(0,Math.min(100,cut))} aria-valuetext={`${Math.round(100-Math.max(0,Math.min(100,cut)))} % transformado`}
          onChange={e=>{const v=+e.target.value;setDrag(true);setCut(v===100?111:v===0?-11:v);setStage(v===100?0:v===0?4:3)}}/>
      </div>
      <aside className="hero-figures">
        {stats.map(([Icon,label,value],i)=><div key={label}>
          {Icon?<Icon/>:<i/>}
          <div><span>{label}</span><strong>{value}{i===1&&<small> anual</small>}</strong></div>
        </div>)}
        <Link href={"/rentabilidad?inmueble="+p.slug+"#simulador"}>Simulación · {p.name} ↗</Link>
      </aside>
      <StageSelector stage={stage} choose={choose}/>
      <Link className="view-model" href={"/transformacion?fase="+stage+"#modelo"}><Box size={17}/>Explorar en 3D</Link>
    </div>
    <div className="claims">{claims.map(([Icon,title,description])=><div key={title}><Icon/><div><h2>{title}</h2><p>{description}</p></div></div>)}</div>
  </section>
}
