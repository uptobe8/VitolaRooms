"use client"
import Image from "next/image"
import { useState } from "react"
import { ArrowUp, Undo2 } from "lucide-react"
import { properties, gallery, picture } from "@/data/properties"
const rooms=gallery(properties[0])
const edges=[
  [[2,25,57],[1,68,46],[3,80,74]],
  [[4,66,50],[0,23,74]],
  [[0,70,64]],
  [[0,24,70]],
  [[1,35,68]]
]
export default function Tour(){
  const [route,go]=useState([0])
  const active=route[route.length-1]
  function visit(i:number){if(i!==active)go([...route,i])}
  return <section className="wrap tour" aria-label="Recorrido interactivo">
    <div className="tour-image">
      <Image key={active} src={picture(properties[0],rooms[active].key)} alt={rooms[active].alt} fill quality={92} sizes="(max-width:850px) 96vw, 65vw" priority/>
      {edges[active].map(([to,x,y])=><button key={to} onClick={()=>visit(to)} style={{left:x+"%",top:y+"%"}}><ArrowUp size={17}/>{rooms[to].label}</button>)}
    </div>
    <div className="tour-guide">
      <p className="eyebrow">Estancia actual</p>
      <h2 aria-live="polite">{rooms[active].label}</h2>
      <div className="tour-map">{rooms.map(({label},i)=><button onClick={()=>visit(i)} aria-pressed={i===active} key={i}>{label}</button>)}</div>
      <button className="text-link" disabled={route.length===1} onClick={()=>go(route.slice(0,-1))}><Undo2/>Volver sobre mis pasos</button>
    </div>
  </section>
}
