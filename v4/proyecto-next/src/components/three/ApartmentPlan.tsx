"use client"

import dynamic from "next/dynamic"
import { Component, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { StageSelector,stages } from "./Stages"
import { Box, Minus, Plus, RotateCcw, RotateCw, SquareDashed } from "lucide-react"
import { useInView } from "framer-motion"
import type { Property } from "@/data/properties"
import { money,two } from "@/lib/format"
import { apartment, type Plan } from "./apartment"

const Scene=dynamic(()=>import("./Scene"),{ssr:false,loading:()=> <span className="scene-loading" role="status">Preparando el modelo…</span>})
class GraphicsBoundary extends Component<{children:ReactNode,onError:()=>void},{failed:boolean}> {
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  componentDidCatch(){this.props.onError()}
  render(){return this.state.failed?null:this.props.children}
}
function TopView({plan,selected,select}:{plan:Plan,selected:number,select:(n:number)=>void}){
  return <svg className="top-view" viewBox={`-.65 -.65 ${plan.width+1.3} ${plan.depth+1.3}`} aria-hidden="true">
    {plan.parts.map(({x,z,w,d,color,room,disk,h},i)=><rect key={i} x={x} y={z} width={w} height={d}
      rx={disk?w/2:Math.min(w,d,h)*.08} fill={room===selected&&selected>0&&h===.025?"#cdf36c":color}
      stroke={h>.04?"#0B1714":"none"} strokeWidth=".025" onClick={()=>select(room)}/>)}
    {plan.labels.filter(l=>l.room).map(({room,x,z})=><g key={room} onClick={()=>select(room)}>
      <circle cx={x} cy={z} r=".46" fill={selected===room?"#CDF36C":"#0B1714"}/>
      <text x={x} y={z+.14} textAnchor="middle" fill={selected===room?"#0B1714":"#F4F5EF"} fontSize=".43">{two(room)}</text>
    </g>)}
  </svg>
}

const angle=-.49
export default function ApartmentPlan({property:p,initial=4,transform=false}:{property:Property,initial?:number,transform?:boolean}) {
  const [stage,setStage]=useState(initial)
  const [phase,setPhase]=useState(initial)
  const current=useRef(initial)
  useEffect(()=>{
    const from=current.current
    const start=performance.now()
    const duration=matchMedia("(prefers-reduced-motion: reduce)").matches?0:Math.abs(stage-from)*650
    let frame=0
    const step=(now:number)=>{
      const t=duration?Math.min(1,(now-start)/duration):1
      current.current=from+(stage-from)*t*t*(3-2*t)
      setPhase(current.current)
      if(t<1)frame=requestAnimationFrame(step)
    }
    frame=requestAnimationFrame(step)
    return ()=>cancelAnimationFrame(frame)
  },[stage])
  const panel=useRef<HTMLDivElement>(null)
  const visible=useInView(panel,{once:true,margin:"220px"})
  const [view,setView]=useState<"2d"|"3d">("3d")
  const [gpu,setGpu]=useState<boolean|null>(null)
  const [ready,setReady]=useState(false)
  const markReady=useCallback(()=>setReady(true),[])
  const gpuFail=useCallback(()=>setGpu(false),[])
  const [selected,select]=useState(0)
  const [rotation,rotate]=useState(angle)
  const [zoom,setZoom]=useState(1)
  const start=useRef<{x:number,angle:number}|null>(null)
  const plan=useMemo(()=>apartment(p),[p])
  const display=useMemo(()=>{
    if(phase===4||(gpu&&view==="3d"))return plan
    return {...plan,parts:plan.parts.filter(b=>["wall","floor","frame","glass"].includes(b.kind||"")||phase>2.2+b.room*.17).map(b=>b.kind==="wall"?{...b,x:b.x+Math.max(0,1-phase/2)*.5,color:stage===1?"#9bbe50":b.color}:b)}
  },[phase,gpu,view,plan,stage])
  useEffect(()=>{
    if(!visible)return
    try{
      const ctx=document.createElement("canvas").getContext("webgl2")
      setGpu(!!ctx)
      ctx?.getExtension("WEBGL_lose_context")?.loseContext()
    }catch{setGpu(false)}
  },[visible])
  const is3d=gpu!==false&&view==="3d"
  return <><div ref={panel} className="plan-panel">
    <div className="plan-stage">
      <div className="plan-actions">
        <div className="plan-toggle">
          {gpu!==false&&<button aria-pressed={is3d} onClick={()=>setView("3d")}><Box/>3D</button>}
          <button aria-pressed={!is3d} onClick={()=>{setView("2d");setReady(false)}}><SquareDashed/>2D</button>
        </div>
        {is3d&&<div className="plan-tools">
          <button aria-label="Girar plano a la izquierda" onClick={()=>rotate(v=>v-.45)}><RotateCcw/></button>
          <button aria-label="Girar plano a la derecha" onClick={()=>rotate(v=>v+.45)}><RotateCw/></button>
          <button aria-label="Alejar plano" disabled={zoom<.81} onClick={()=>setZoom(v=>v-.2)}><Minus/></button>
          <button aria-label="Acercar plano" disabled={zoom>1.59} onClick={()=>setZoom(v=>v+.2)}><Plus/></button>
        </div>}
      </div>
      <div className={`model-canvas ${is3d?"movable":""}`}
        onPointerDown={e=>{if(is3d){start.current={x:e.clientX,angle:rotation};(e.target as Element).setPointerCapture(e.pointerId)}}}
        onPointerMove={e=>{if(is3d&&start.current)rotate(start.current.angle+(e.clientX-start.current.x)*.009)}}
        onLostPointerCapture={()=>{start.current=null}}
        onPointerUp={()=>{start.current=null}}
        onPointerCancel={()=>{start.current=null}}>
        {is3d&&gpu&&
          <GraphicsBoundary onError={gpuFail}><Scene phase={phase} plan={plan} selected={selected} select={select} rotation={rotation} zoom={zoom} fail={gpuFail} ready={markReady}/></GraphicsBoundary>}
        {(!is3d||!gpu||!ready)&&<TopView plan={display} selected={selected} select={select}/>}
      </div>
      <div className="plan-caption">
        <span>{is3d?"Arrastra para girar la vivienda":"Selecciona una habitación"}</span>
        <button type="button" onClick={()=>{rotate(angle);setZoom(1);select(0);setStage(4)}}>Restablecer</button>
      </div>
    </div>
    <div className="room-key">
      <div className="room-heading"><span>Estancia</span><span>Renta prevista</span></div>
      <button aria-pressed={selected===0} onClick={()=>select(0)}><span>Vivienda completa</span><span>{p.size} m²</span></button>
      {p.roomSizes.map((area,i)=><button key={i} aria-pressed={selected===i+1} onClick={()=>select(i+1)}><span>Hab. {two(i+1)} <small>· {area} m²</small></span><span>{money(p.prices[i])}/mes</span></button>)}
      <p className="fine-print" aria-live="polite">{selected===0?`${p.baths} baños, cocina equipada y salón compartido. Plano orientativo.${gpu===false?" Vista 2D para este dispositivo.":""}`:`Habitación ${two(selected)} de ${p.roomSizes[selected-1]} m² con cama, armario y escritorio. Renta de referencia a plena ocupación.`}</p>
    </div>
  </div>
    {transform&&<>
      <StageSelector stage={stage} choose={setStage}/>
      <p className="fine-print text-center" aria-live="polite"><strong>{stages[stage]} · </strong>{[
        "Estructura y estancias antes del acondicionamiento.",
        "Señalamos los tabiques que permiten ajustar el reparto de superficies.",
        "Las divisiones se desplazan para dejar sitio a dormitorios y zonas de paso.",
        "Se instala el suelo de madera y se incorporan muebles y textiles por zonas.",
        "La iluminación y el mobiliario completan las estancias."
      ][stage]}</p>
    </>}
  </>
}
