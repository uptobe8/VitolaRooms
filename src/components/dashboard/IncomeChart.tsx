"use client"

import {useId,useState} from "react"
import {useInvestor} from "./InvestorShell"
import { money, round } from "@/lib/format"

export type IncomePoint={month:string,year:string,label:string,amount:number}
export default function IncomeChart({history,title="Evolución de ingresos"}:{history:IncomePoint[],title?:string}){
  const {profile}=useInvestor()
  const [picked,setPicked]=useState<number>()
  const [hover,setHover]=useState<number>()
  const id=useId().replace(/:/g,"")
  const period=picked??profile.periodo
  const rows=history.slice(-period)
  const total=round(rows.reduce((v,r)=>v+r.amount,0))
  const max=Math.max(...rows.map(r=>r.amount))
  const min=Math.min(...rows.map(r=>r.amount))
  const step=Math.max(5,Math.ceil((max-min)/15)*5)
  const bottom=Math.max(0,Math.floor(min/step)*step-(min%step<1?step:0))
  const steps=4
  const climb=Math.max(step,Math.ceil((max-bottom)/steps))
  const points=rows.map(({amount},i)=>({x:i/(rows.length-1)*100,y:100-(amount-bottom)/(climb*steps)*100}))
  const line=points.map(({x,y},i)=>{
    if(!i)return `M${x} ${y}`
    const px=points[i-1].x,py=points[i-1].y
    return `C${(px+x)/2} ${py} ${(px+x)/2} ${y} ${x} ${y}`
  }).join(" ")
  const focus=hover!==undefined&&hover<rows.length?hover:rows.length-1
  const active=rows[focus]
  return <section className="dash-card income-chart">
    <div className="dash-card-head">
      <h2>{title}</h2>
      <div className="chart-period" role="group" aria-label="Periodo de la gráfica">
        {[3,6,12].map(n=><button key={n} aria-label={n+" meses"} aria-pressed={period===n} onClick={()=>{setPicked(n);setHover(undefined)}}>{n}M</button>)}
      </div>
    </div>
    <div className="chart-caption" aria-live="polite">
      <strong>{money(hover===undefined?total:active.amount,true)}</strong>
      <span>{hover===undefined?"Últimos "+period+" meses":active.label}</span>
    </div>
    <div className="chart-grid" onPointerLeave={e=>{if(e.pointerType==="mouse")setHover(undefined)}}>
      {Array.from({length:steps+1},(_,i)=><div className="chart-guide" key={i} style={{top:100-i*100/steps+"%"}}><span>{money(bottom+climb*i)}</span></div>)}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#CDF36C" stopOpacity=".25"/>
            <stop offset="100%" stopColor="#CDF36C" stopOpacity="0"/>
          </linearGradient>
        </defs>
        <path d={line+" L100 100 L0 100 Z"} fill={"url(#"+id+")"}/>
        <path d={line} fill="none" stroke="#CDF36C" strokeWidth="2.3" vectorEffect="non-scaling-stroke" strokeLinecap="round"/>
      </svg>
      {points.map(({x,y},i)=><button key={i} type="button" className={`chart-point ${focus===i?"active":""}`}
        aria-label={rows[i].label+" · "+money(rows[i].amount,true)} aria-pressed={hover===i}
        style={{left:x+"%",width:Math.min(14,100/(rows.length-1))+"%"}}
        onFocus={()=>setHover(i)} onBlur={()=>setHover(undefined)}
        onClick={()=>setHover(i)} onPointerEnter={()=>setHover(i)}>
        <i style={{top:y+"%"}}/>
        <span className={period===12&&i%2===1?"minor":""}>{rows[i].month.slice(0,3)}</span>
      </button>)}
    </div>
  </section>
}
