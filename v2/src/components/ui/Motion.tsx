"use client"

import { motion, useReducedMotion, useInView, animate } from "framer-motion"
import { useRef, useEffect, type ReactNode } from "react"
import { money, pct, number } from "@/lib/format"

export function Reveal({children,delay=0,className=""}:{children:ReactNode,delay?:number,className?:string}) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={false}
    style={{translateZ:0}} whileInView={reduced?{}:{y:[14,0],opacity:[0.78,1]}}
    transition={{ease:[0.16,1,0.3,1],duration:0.72,delay}} viewport={{once:true,amount:0.06}}>
    {children}
  </motion.div>
}
const formats = {money,pct,number}
export function Counter({value,type="number"}:{value:number,type?:keyof typeof formats}) {
  const el=useRef<HTMLSpanElement>(null)
  const reduced=useReducedMotion()
  const entered=useInView(el,{once:true})
  const fmt=formats[type]
  useEffect(()=>{
    if(!entered||reduced)return
    const motion=animate(0,value,{duration:1.05,ease:[0.16,1,0.3,1],onUpdate(current){if(el.current)el.current.textContent=fmt(current)}})
    return ()=>motion.stop()
  },[entered,value,fmt,reduced])
  return <span ref={el}>{fmt(value)}</span>
}
