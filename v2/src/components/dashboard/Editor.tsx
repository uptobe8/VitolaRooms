"use client"

import { useState, type FormEvent } from "react"
import { Check, ChevronDown } from "lucide-react"
import { Avatar,initialProfile,useInvestor } from "./InvestorShell"

export default function Editor(){
  const {profile,save}=useInvestor()
  const [result,setResult]=useState("")
  const [reset,setReset]=useState(0)
  function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault()
    const data=new FormData(e.currentTarget)
    const value=(key:string)=>String(data.get(key)||"").trim()
    const next={nombre:value("nombre"),apellidos:value("apellidos"),ciudad:value("ciudad"),periodo:Number(value("periodo"))}
    if(!next.nombre||!next.apellidos||!next.ciudad){
      setResult("Completa los campos con datos válidos.")
      return
    }
    setResult(save(next)?"Cambios guardados para esta sesión.":"Tu navegador ha bloqueado el almacenamiento de esta sesión.")
  }
  function restore(){
    if(save(initialProfile)){
      setReset(n=>n+1)
      setResult("Perfil de demostración restablecido.")
    }else setResult("No ha sido posible restablecer el perfil en este navegador.")
  }
  return <div className="profile-edit">
    <section className="dash-card profile-card">
      <Avatar/>
      <h2>{profile.nombre} {profile.apellidos}</h2>
      <span>{profile.ciudad} · España</span>
      <span>Cuenta de demostración</span>
    </section>
    <section className="dash-card profile-form">
      <h2>Datos y preferencias</h2>
      <p>Utiliza datos ficticios. Los cambios se guardan en esta pestaña hasta que cierres la sesión.</p>
      <form className="profile-fields" key={[profile.nombre,profile.apellidos,profile.ciudad,profile.periodo,reset].join("-")} onSubmit={submit} onChange={()=>setResult("")}>
        {(["nombre","apellidos","ciudad"] as const).map(field=><div key={field} className="form-cell">
          <label htmlFor={field}>{field.charAt(0).toUpperCase()+field.slice(1)}</label>
          <input required id={field} name={field} defaultValue={profile[field]} maxLength={40} autoComplete="off"/>
        </div>)}
        <div className="form-cell">
          <label htmlFor="periodo">Periodo inicial de las gráficas</label>
          <div className="select-shell">
            <select id="periodo" name="periodo" defaultValue={profile.periodo}>
              {[3,6,12].map(months=><option value={months} key={months}>Últimos {months} meses</option>)}
            </select><ChevronDown/>
          </div>
        </div>
        <div className="wide-field flex flex-wrap items-center gap-5">
          <button type="submit" className="btn primary">Guardar cambios<Check/></button>
          <button type="button" className="text-link" onClick={restore}>Restablecer perfil</button>
        </div>
        <p role="status" className="wide-field text-sm text-lime">{result}</p>
      </form>
    </section>
  </div>
}
