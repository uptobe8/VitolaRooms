"use client"

import Image from "next/image"
import { useState } from "react"
import { ChevronDown, Info, SlidersHorizontal } from "lucide-react"
import { Eyebrow, TextLink } from "@/components/ui/Elements"
import { Figures } from "./EconomicTables"
import { findProperty, picture, properties, detailPath } from "@/data/properties"
import { money,pct } from "@/lib/format"
import { simulate, projection, scenarios, type Scenario } from "@/lib/economics"

const explain: Record<Scenario,string>={
  Conservador:"Rentas un 5 % inferiores y diez puntos menos de ocupación que en el escenario base.",
  Base:"Renta prevista por habitación y ocupación media estimada para la vivienda.",
  Optimista:"Rentas un 5 % superiores y tres puntos más de ocupación que en el escenario base."
}
export default function Simulator({initial}:{initial?:string}){
  const [slug,setSlug]=useState(initial||properties[0].slug)
  const [amount,setAmount]=useState("10000")
  const [scenario,setScenario]=useState<Scenario>("Base")
  const p=findProperty(slug)??properties[0]
  const {capital}=projection(p)
  const valid=Number.isInteger(Number(amount))&&Number(amount)>=p.minimum&&Number(amount)<=capital
  const investment=valid?Number(amount):0
  const r=simulate(p,investment,scenario)
  const alternatives=scenarios.map(s=>simulate(p,investment,s))
  const high=alternatives[2].annualShare||1
  const bounded=Math.min(capital,Math.max(p.minimum,Number(amount)||0))
  const share=new Intl.NumberFormat("es-ES",{minimumFractionDigits:2,maximumFractionDigits:3}).format(r.share)

  function setProperty(id:string){
    const target=findProperty(id)
    if(!target)return
    setSlug(id)
    setAmount(String(Math.max(target.minimum,Math.min(projection(target).capital,Number(amount)||0))))
    if(!process.env.NEXT_PUBLIC_OFFLINE&&location.protocol!=="file:")window.history.replaceState(null,"",location.pathname+"?inmueble="+id+"#simulador")
  }
  return <>
    <section className="wrap simulation" id="simulador" aria-label="Simulador de inversión">
      <div className="calculator">
        <div className="calc-head"><SlidersHorizontal/><h2>Simula tu inversión</h2></div>
        <div className="calc-choices">
          <label htmlFor="chosen-home">Vivienda</label>
          <div className="calc-select">
            <Image alt="" src={picture(p)} width={56} height={42} quality={82}/>
            <select id="chosen-home" value={p.slug} onChange={e=>setProperty(e.target.value)}>
              {properties.map(home=><option key={home.slug} value={home.slug}>{home.name} · {home.city}</option>)}
            </select>
            <ChevronDown size={18}/>
          </div>
        </div>
        <div className="amount-field">
          <label htmlFor="amount">Tu aportación</label>
          <div><input id="amount" type="number" step={1} min={p.minimum} max={capital} inputMode="numeric" value={amount} aria-invalid={!valid} aria-describedby={valid?undefined:"amount-error"}
            onChange={e=>setAmount(e.target.value)}/><span>€</span></div>
        </div>
        <input className="amount-range" aria-label="Ajustar aportación" aria-valuetext={money(bounded)} type="range" min={p.minimum} max={capital} step={1} value={bounded}
          style={{background:`linear-gradient(90deg, var(--lime) ${(bounded-p.minimum)/(capital-p.minimum)*100}%, var(--line) 0)`}} onChange={e=>setAmount(e.target.value)}/>
        <div className="limits"><span>{money(p.minimum)}</span><span>{money(capital)}</span></div>
        {!valid&&<p className="amount-error" id="amount-error" role="alert">Indica un importe en euros enteros entre {money(p.minimum)} y {money(capital)}.</p>}
        <fieldset className="scenario-field">
          <legend>Escenario</legend>
          <div>{scenarios.map(s=><button key={s} onClick={()=>setScenario(s)} aria-pressed={scenario===s}>{s}</button>)}</div>
          <p>{explain[scenario]} Los gastos se mantienen constantes.</p>
        </fieldset>
      </div>
      <div className="calc-result">
        <Eyebrow>Simulación ilustrativa</Eyebrow>
        <div aria-live="polite" aria-atomic="true">
          <div className="projected-month"><span>Ingreso mensual estimado</span><strong>{valid?money(r.monthlyShare,true):"—"}</strong></div>
          <dl className="result-split"><div><dt>Beneficio anual</dt><dd>{valid?money(r.annualShare,true):"—"}</dd></div><div><dt>Rentabilidad anual</dt><dd>{pct(r.rate)}</dd></div></dl>
        </div>
        <dl className="result-rows">
          <div><dt>Participación en el proyecto</dt><dd>{valid?share+" %":"—"}</dd></div>
          <div><dt>Ocupación estimada</dt><dd>{pct(r.occupancy)}</dd></div>
          <div><dt>Rentas netas del inmueble al mes</dt><dd>{money(r.monthly,true)}</dd></div>
        </dl>
        <TextLink href={detailPath(p)}>Ver la ficha de {p.name}</TextLink>
      </div>
    </section>
    <div className="wrap sim-note"><Info size={17}/><p>Simulación de un año completo de explotación con datos ilustrativos, antes de impuestos personales. Los resultados pueden variar. Los tres escenarios no cubren todos los riesgos, incluida la posible pérdida del capital.</p></div>
    <section className="wrap scenario-compare section-pad">
      <div>
        <Eyebrow>{p.name} · {p.city}</Eyebrow>
        <h2>Un inmueble, <em>tres escenarios</em></h2>
        <p>Compara tu beneficio anual estimado con distintos niveles de renta y ocupación. Los cálculos usan la participación exacta y redondean el resultado final a céntimos.</p>
        <div className="scenario-bars">
          {scenarios.map((s,i)=><button key={s} aria-pressed={s===scenario} onClick={()=>setScenario(s)}>
            <span>{s} · {pct(alternatives[i].occupancy)} de ocupación</span>
            <strong>{valid?money(alternatives[i].annualShare,true):"—"}</strong>
            <i><b style={{width:alternatives[i].annualShare/high*100+"%"}}/></i>
          </button>)}
        </div>
      </div>
      <div className="calculation-rows">
        <h3>De la renta al beneficio</h3><p>Vivienda completa · Escenario {scenario.toLowerCase()}</p>
        <Figures rows={[
          ["Alquiler mensual a plena ocupación",money(r.potential,true)],
          ["Vacancia estimada","− "+money(r.potential-r.gross,true)],
          ["Gastos operativos","− "+money(p.costs.operations,true)],
          ["Gestión","− "+money(p.costs.management,true)],
          ["Reserva de mantenimiento","− "+money(p.costs.reserve,true)],
          ["Beneficio mensual estimado",money(r.monthly,true)]
        ]}/>
      </div>
    </section>
  </>
}
