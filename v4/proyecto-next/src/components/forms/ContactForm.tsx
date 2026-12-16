"use client"

import Link from "next/link"
import { useState, useRef, type FormEvent } from "react"
import { ArrowUpRight, Check, ChevronDown, LoaderCircle } from "lucide-react"
import { properties } from "@/data/properties"
import { interests, ranges, type Interest, type FieldErrors, type Contact } from "@/lib/contact"
import { ButtonLink } from "@/components/ui/Elements"
import { useRouter } from "next/navigation"

const inputs=[
  {id:"nombre",label:"Nombre",type:"text",auto:"given-name",max:90},
  {id:"apellidos",label:"Apellidos",type:"text",auto:"family-name",max:90},
  {id:"email",label:"Correo electrónico",type:"email",auto:"email",max:254},
  {id:"telefono",label:"Teléfono",type:"tel",auto:"tel",max:32}
] as const

export default function ContactForm({home,initial}:{home:string,initial:Interest}){
  const [interest,setInterest]=useState<Interest>(initial)
  const [errors,setErrors]=useState<FieldErrors>({})
  const [failure,setFailure]=useState("")
  const [busy,setBusy]=useState(false)
  const [ref,setRef]=useState("")
  const confirmed=useRef<HTMLHeadingElement>(null)
  const formEl=useRef<HTMLFormElement>(null)
  const router=useRouter()
  if(process.env.NEXT_PUBLIC_OFFLINE)return <section><h2>Contacto en línea</h2><p className="lead">El envío de consultas requiere la versión con servidor. Esta copia local no recoge datos personales.</p><div className="mt-7"><ButtonLink href="/faq">Consultar preguntas frecuentes</ButtonLink></div></section>
  function attrs(key:keyof Contact){
    return {name:key,id:key,"aria-invalid":!!errors[key],"aria-describedby":errors[key]?"error-"+key:undefined}
  }
  function error(key:keyof Contact) {
    return errors[key]&&<small id={"error-"+key} className="form-error">{errors[key]?.[0]}</small>
  }
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault()
    if(busy)return
    const data=new FormData(e.currentTarget)
    const payload={inmueble:"",rango:"Sin definir",...Object.fromEntries(data),consentimiento:data.has("consentimiento")}
    setBusy(true);setFailure("");setErrors({})
    try{
      const response=await fetch("/api/contacto",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)})
      const result=await response.json()
      if(!response.ok||!result.referencia){
        setFailure(result.message||"No se pudo registrar la consulta.")
        setErrors(result.errors||{})
        const first=Object.keys(result.errors||{})[0]
        if(first)requestAnimationFrame(()=>document.getElementById(first)?.focus())
      }else{
        setRef(result.referencia)
        requestAnimationFrame(()=>{confirmed.current?.focus();confirmed.current?.scrollIntoView({block:"center"})})
      }
    }catch{setFailure("No hemos podido confirmar el registro. Comprueba tu conexión y vuelve a intentarlo.")}
    finally{setBusy(false)}
  }
  if(ref)return <section className="contact-success">
    <span><Check/></span><h2 ref={confirmed} tabIndex={-1}>Consulta registrada</h2>
    <p>Gracias por escribirnos. Hemos guardado los datos de tu consulta con la referencia <strong>{ref}</strong>.</p>
    <ButtonLink href="/oportunidades">Ver oportunidades</ButtonLink>
    <button className="text-link" type="button" onClick={()=>{router.replace("/contacto");setInterest("inversion");setRef("");requestAnimationFrame(()=>formEl.current?.querySelector("input")?.focus())}}>Enviar otra consulta</button>
  </section>
  const showRange=interest!=="privacidad"&&interest!=="acceso"
  return <form className="contact-fields" ref={formEl} onSubmit={submit} aria-label="Formulario de contacto" noValidate>
    {inputs.map(({id,type,label,auto,max})=><div className="form-cell" key={id}>
      <label htmlFor={id}>{label}{id==="telefono"&&<span> (opcional)</span>}</label>
      <input {...attrs(id)} type={type} autoComplete={auto} maxLength={max} required={id!=="telefono"}/>{error(id)}
    </div>)}
    {showRange&&<div className="form-cell">
      <label htmlFor="rango">Rango de inversión</label>
      <div className="select-shell">
        <select {...attrs("rango")} defaultValue="" required>
          <option value="" disabled>Elige un rango</option>
          {ranges.map(r=><option key={r}>{r}</option>)}
        </select><ChevronDown/>
      </div>{error("rango")}
    </div>}
    <div className={`form-cell ${showRange?"":"wide-field"}`}>
      <label htmlFor="interes">Interés principal</label>
      <div className="select-shell"><select {...attrs("interes")} value={interest} onChange={e=>setInterest(e.target.value as Interest)}>
        {Object.entries(interests).map(([v,label])=><option key={v} value={v}>{label}</option>)}
      </select><ChevronDown/></div>{error("interes")}
    </div>
    {interest==="inmueble"&&<div className="form-cell wide-field">
      <label htmlFor="inmueble">Vivienda</label>
      <div className="select-shell"><select {...attrs("inmueble")} defaultValue={home} required>
        <option value="" disabled>Elige una vivienda</option>
        {properties.map(p=><option key={p.slug} value={p.slug}>{p.name} · {p.city}</option>)}
      </select><ChevronDown/></div>{error("inmueble")}
    </div>}
    <div className="form-cell wide-field">
      <label htmlFor="mensaje">Mensaje</label>
      <textarea {...attrs("mensaje")} rows={4} maxLength={2000} required/>{error("mensaje")}
    </div>
    <div className="hidden" aria-hidden="true"><label>Web<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
    <div className="wide-field">
      <label className="consent"><input type="checkbox" {...attrs("consentimiento")} required/>
        <span>He leído la <Link href="/politica-de-privacidad" target="_blank">política de privacidad</Link> y acepto el tratamiento de mis datos para gestionar esta consulta.</span>
      </label>
      {error("consentimiento")}
    </div>
    {failure&&<p role="alert" className="form-error wide-field">{failure}</p>}
    <button type="submit" className="btn primary wide-field" disabled={busy}>{busy?<>Enviando…<LoaderCircle className="animate-spin"/></>:<>Enviar consulta<ArrowUpRight/></>}</button>
  </form>
}
