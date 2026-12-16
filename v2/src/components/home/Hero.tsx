"use client"

import Image from "@/components/ui/PagesImage"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { ArrowDown, ArrowUpRight, BedDouble, CirclePlay, MapPin, Pause, Play, RotateCcw, TrendingUp, Wallet } from "lucide-react"
import { useReducedMotion, useScroll, useTransform, motion } from "framer-motion"
import { ButtonLink, Eyebrow } from "@/components/ui/Elements"
import { picture, detailPath, type Property } from "@/data/properties"
import { projection } from "@/lib/economics"
import { money, pct } from "@/lib/format"

const phases = [
  { key:"antes",label:"Antes", description:"Salón original de Chamberí, vacío y con la antigua cocina al fondo." },
  { key:"obra",label:"Transformación",description:"Rehabilitación del parqué, nueva iluminación y revestimientos de nogal." },
  { key:"salon",label:"Después",description:"El salón terminado, amueblado y preparado para sus seis residentes." }
]

export default function Hero({property:p}:{property:Property}) {
  const section=useRef<HTMLElement>(null)
  const { scrollYProgress }=useScroll({target:section,offset:["start start","end start"]})
  const y=useTransform(scrollYProgress,[0,1],["0%","14%"])
  const reduced=useReducedMotion()
  const [phase,setPhase]=useState(0)
  const [play,setPlay]=useState(true)
  const [loaded,setLoaded]=useState(0)
  const [replay,setReplay]=useState(false)
  const {rate,monthly}=projection(p)
  useEffect(()=>{
    if(reduced){setPhase(2);setPlay(false)}
  },[reduced])
  useEffect(()=>{
    if(!play || loaded!==7 || reduced)return
    if(phase===2){setPlay(false);return}
    const timer=setTimeout(()=>setPhase(v=>Math.min(v+1,2)),replay?2600:phase===0?550:1200)
    return ()=>clearTimeout(timer)
  },[phase,play,loaded,reduced,replay])
  function choose(i:number){
    setPlay(false)
    setPhase(i)
  }
  function toggle(){
    if(phase===2){setPhase(0);setReplay(true)}
    setPlay(!play)
  }
  return <section ref={section} className={`hero phase-${phase} ${play?"playing":""}`} aria-label="Transformación de una vivienda en Chamberí">
    <motion.div className="hero-world" style={{y:reduced?0:y}}>
      <div className="hero-photos">
        {phases.map(({key},i)=><Image key={key} alt="" src={picture(p,key)} fill priority unoptimized
          className={`hero-frame frame-${i} ${i<=phase?"exposed":""}`}
          onLoad={()=>setLoaded(v=>v|(1<<i))} onError={()=>setLoaded(v=>v|(1<<i))}/>)}
        <svg className="draft" viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" aria-hidden="true">
          <path d="M624 98v568M636 128l530 40M1142 128v502M520 629l688-54M728 839l912-24 45-160-844-16zM629 619l821-48M1208 114v519m149-584v586m143-610v673"/>
          <path strokeDasharray="8 8" d="M671 111l4 550m18-540 2 521m-52-102 519-32m-567 207 942-27M690 618l29 275m112-275 38 272M982 673l93 231m66-249 172 252"/>
        </svg>
      </div>
    </motion.div>
    <div className="hero-shade"/>
    <div className="wrap hero-inner">
      <div className="hero-copy">
        <Eyebrow>Inversión inmobiliaria fraccionada</Eyebrow>
        <h1>Invierte en viviendas<br/> transformadas<br className="mobile-break"/> para<br className="desktop-break"/> generar <em>ingresos mensuales</em></h1>
        <p className="hero-sub">Adquiere participaciones en inmuebles<span> seleccionados y transformados por Vitola Rooms</span> para alquiler por habitaciones, con gestión integral<span> y seguimiento claro de cada activo</span>.</p>
        <div className="hero-actions flex items-center">
          <ButtonLink href="/oportunidades">Ver oportunidades</ButtonLink>
          <ButtonLink href="/como-funciona" variant="outline" icon="none"><CirclePlay/>Cómo funciona</ButtonLink>
        </div>
      </div>
      <div className="hero-data" aria-label="Proyecciones del proyecto">
        <Link className="locator metric-rate" href={detailPath(p)+"#proyeccion"}>
          <div className="glass-tag">
            <TrendingUp aria-hidden="true"/>
            <span><strong>{pct(rate)}</strong><small>Rentabilidad estimada</small></span>
          </div>
          <span className="connector"><i/></span>
        </Link>
        <Link className="locator metric-month" href={detailPath(p)+"#proyeccion"}>
          <div className="glass-tag">
            <Wallet aria-hidden="true"/>
            <span><strong>{money(monthly)}<span> / mes</span></strong><small>Ingreso neto estimado</small></span>
          </div>
          <span className="connector"><i/></span>
        </Link>
      </div>
      <div className="hero-control">
        <div className="timeline" role="group" aria-label="Fases de la transformación">
          <button type="button" className="icon-btn play" onClick={toggle} aria-label={play?"Pausar transformación":phase===2?"Repetir transformación":"Reanudar transformación"}>
            {play?<Pause fill="currentColor"/>:phase===2?<RotateCcw/>:<Play fill="currentColor"/>}
          </button>
          {phases.map(({key,label},i)=><button type="button" key={key} className={`time-step ${i===phase?"now":""} ${i<phase?"seen":""}`} onClick={()=>choose(i)} aria-pressed={i===phase}>
            <span>{label}</span><b/>
          </button>)}
          <span className="sr-only" aria-live="polite">{phases[phase].description}</span>
        </div>
        <a className="discover" href="#modelo" aria-label="Descubrir el modelo"><ArrowDown size={20}/></a>
        <Link className="hero-place" href={detailPath(p)}>
          <span><MapPin size={17}/>Chamberí, Madrid</span><span className="hero-beds"><BedDouble size={18}/>{p.prices.length} habitaciones</span>
          <span className="icon-btn"><ArrowUpRight/></span>
        </Link>
      </div>
    </div>
  </section>
}
