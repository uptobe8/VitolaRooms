"use client"

import Image from "@/components/ui/PagesImage"
import { useState, useRef } from "react"
import { ArrowLeft, ArrowRight, Expand, Images, X } from "lucide-react"
import { gallery,picture,type Property } from "@/data/properties"
import { two } from "@/lib/format"

export default function Gallery({property:p}:{property:Property}){
  const [active,setActive]=useState(0)
  const modal=useRef<HTMLDialogElement>(null)
  const touch=useRef<number|null>(null)
  const shots=gallery(p)
  const move=(d:number)=>setActive(i=>(i+d+shots.length)%shots.length)
  const open=(i:number)=>{setActive(i);modal.current?.showModal()}
  const current=shots[active]
  return <section className="property-gallery" aria-label="Galería de la vivienda">
    <div className="gallery-grid">
      {shots.slice(0,3).map((shot,i)=><button type="button" className="gallery-item" key={shot.key} aria-label={"Ampliar imagen de " + shot.label.toLowerCase()} onClick={()=>open(i)}>
        <Image src={picture(p,shot.key)} alt={shot.alt} fill sizes={i===0?"(max-width:680px) 90vw, 61vw":"(max-width:680px) 45vw, 30vw"} priority={i===0} quality={92}/>
        {i===0&&<span className="gallery-label"><Images size={17}/>Ver galería · {shots.length}</span>}
        {i>0&&<span className="expand-shot"><Expand size={18}/></span>}
      </button>)}
    </div>
    <dialog ref={modal} className="lightbox" aria-label={"Recorrido por " + p.name} onKeyDown={e=>{
      if(e.key==="ArrowLeft")move(-1)
      if(e.key==="ArrowRight")move(1)
    }}>
      <div className="lightbox-inner" onClick={e=>{if(e.target===e.currentTarget)modal.current?.close()}}>
        <div className="lightbox-bar"><strong>{p.name} <span>· {p.city}</span></strong><button className="icon-btn" onClick={()=>modal.current?.close()} aria-label="Cerrar galería"><X/></button></div>
        <div className="lightbox-show" onTouchStart={e=>{touch.current=e.touches[0].clientX}} onTouchEnd={e=>{
          if(touch.current===null)return
          const shift=e.changedTouches[0].clientX-touch.current
          if(Math.abs(shift)>50)move(shift>0?-1:1)
          touch.current=null
        }}>
          <Image key={current.key} src={picture(p,current.key)} alt={current.alt} fill sizes="100vw" quality={92}/>
          <button className="icon-btn prev" aria-label="Foto anterior" onClick={()=>move(-1)}><ArrowLeft/></button>
          <button className="icon-btn next" aria-label="Foto siguiente" onClick={()=>move(1)}><ArrowRight/></button>
        </div>
        <div className="lightbox-bar bottom">
          <div className="shot-name" aria-live="polite">{current.label} <span>{two(active+1)} / {two(shots.length)}</span></div>
          <div className="lightbox-thumbs">{shots.map(({key,label},i)=><button key={key} onClick={()=>setActive(i)} aria-label={"Ver " + label.toLowerCase()} aria-pressed={i===active}><Image src={picture(p,key)} alt="" fill sizes="76px"/></button>)}</div>
        </div>
      </div>
    </dialog>
  </section>
}
