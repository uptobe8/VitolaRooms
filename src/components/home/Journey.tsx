"use client"

import {useEffect,useRef,useState} from "react"
import Image from "@/components/ui/PagesImage"
import { journey } from "@/content/process"
import { two } from "@/lib/format"
import { TextLink } from "@/components/ui/Elements"

export default function Journey(){
  const [active,setActive]=useState(0)
  const list=useRef<HTMLOListElement>(null)
  useEffect(()=>{
    const current=list.current
    if(!current)return
    const entries=[...current.children]
    let id=0
    function update(){
      cancelAnimationFrame(id)
      id=requestAnimationFrame(()=>{
        const trigger=window.innerHeight*.46
        const rects=entries.map(e=>e.getBoundingClientRect())
        const index=rects.findIndex(r=>r.bottom>trigger)
        setActive(index<0?entries.length-1:index)
      })
    }
    update()
    window.addEventListener("scroll",update,{passive:true})
    window.addEventListener("resize",update)
    return ()=>{window.removeEventListener("scroll",update);window.removeEventListener("resize",update);cancelAnimationFrame(id)}
  },[])
  return <section className="journey wrap" aria-label="Proceso de inversión en siete pasos">
    <div className="journey-visual">
      <div>
        {journey.map(({image,alt},i)=><Image key={image} className={i===active?"current":""} src={image} alt={alt} aria-hidden={i!==active} fill sizes="45vw" quality={88} priority={i===0}/>)}
        <span>{two(active+1)} / 07</span>
      </div>
      <div className="journey-meter">{journey.map((j,i)=><a href={"#paso-"+(i+1)} key={i} aria-label={j.title} aria-current={i===active?"step":undefined}><i/></a>)}</div>
    </div>
    <ol ref={list}>{journey.map(({title,description,image,alt},i)=><li className={active===i?"active":""} id={"paso-"+(i+1)} key={title}>
      {i%3===0&&<div className="step-mobile-photo"><Image src={image} alt={alt} fill sizes="(max-width:820px) 90vw, 1px" quality={88}/></div>}
      <span>{two(i+1)}</span><h2>{title}</h2><p>{description}</p>
      {i===1&&<TextLink href="/oportunidades">Comparar viviendas</TextLink>}
      {i===3&&<TextLink href="/gestion-integral">Ver la gestión integral</TextLink>}
      {i===5&&<TextLink href="/rentabilidad">Simular mi reparto</TextLink>}
      {i===6&&<TextLink href="/acceso-inversor">Explorar el área de inversor</TextLink>}
    </li>)}</ol>
  </section>
}
