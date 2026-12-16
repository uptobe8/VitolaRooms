"use client"

import Image from "@/components/ui/PagesImage"
import { useState } from "react"
import { services } from "@/content/process"
import { two } from "@/lib/format"

export default function Management(){
  const [mode,setMode]=useState(0)
  const active=services[mode]
  return <section className="management wrap section-pad" id="servicios">
    <h2>De la selección <em>al seguimiento</em></h2>
    <div className="service-tabs" role="group" aria-label="Áreas de gestión">
      {services.map(({name},i)=><button onClick={()=>setMode(i)} key={name} aria-pressed={i===mode}><span>{two(i+1)}</span>{name}</button>)}
    </div>
    <div className="service-current" key={mode} aria-live="polite">
      <div className="service-photo"><Image alt={active.alt} src={active.image} fill quality={88} sizes="(max-width:820px) 90vw, 42vw"/></div>
      <div>
        <h3>{active.title}</h3>
        <dl>{active.steps.map(([title,text])=><div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
      </div>
    </div>
  </section>
}
