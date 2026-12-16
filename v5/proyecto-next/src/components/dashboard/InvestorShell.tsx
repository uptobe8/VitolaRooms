"use client"

import {createContext,useContext,useEffect,useRef,useState,type ReactNode} from "react"
import {Building2,ChartNoAxesCombined,Files,LayoutGrid, ArrowUpRight, LogOut, UserRound, Menu, X} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Brand } from "@/components/ui/Brand"
import { localProfile } from "@/lib/demo"

const links=[
  {label:"Resumen",href:"/dashboard",icon:LayoutGrid},
  {label:"Mis propiedades",href:"/dashboard/propiedades",icon:Building2},
  {label:"Rendimientos",href:"/dashboard/rendimientos",icon:ChartNoAxesCombined},
  {label:"Documentación",href:"/dashboard/documentacion",icon:Files},
  {label:"Mi perfil",href:"/dashboard/perfil",icon:UserRound}
]
export const initialProfile={nombre:"Sofía",apellidos:"Martín",ciudad:"Madrid",periodo:12}
export type Profile=typeof initialProfile
type ContextType = {profile:Profile,save:(updated:Profile)=>boolean}
const InvestorContext = createContext<ContextType>({profile:initialProfile,save:()=>false})
export const useInvestor=()=>useContext(InvestorContext)
export function Avatar(){
  const {profile}=useInvestor()
  return <span className="investor-avatar">{(profile.nombre.charAt(0)+profile.apellidos.charAt(0)).toUpperCase()}</span>
}
export function Greeting(){
  const {profile}=useInvestor()
  return <h1>Hola, <em>{profile.nombre.split(" ")[0]}</em></h1>
}

export default function InvestorShell({children}:{children:ReactNode}){
  const [profile,setProfile]=useState(initialProfile)
  const [menuOpened,openMenu]=useState(false)
  const modal=useRef<HTMLDialogElement>(null)
  const path=usePathname()
  useEffect(()=>{
    try{
      const data=JSON.parse(sessionStorage.getItem(localProfile)||"null")
      if(data&&[3,6,12].includes(data.periodo)&&[data.nombre,data.apellidos,data.ciudad].every(v=>typeof v==="string"&&v.trim().length>0&&v.length<51))setProfile(data)
    }catch{}
  },[])
  useEffect(()=>{
    modal.current?.close()
    const closeOnResize=()=>{if(window.innerWidth>1000)modal.current?.close()}
    window.addEventListener("resize",closeOnResize)
    return ()=>window.removeEventListener("resize",closeOnResize)
  },[path])
  function save(updated:Profile){
    try{sessionStorage.setItem(localProfile,JSON.stringify(updated));setProfile(updated);return true}
    catch{return false}
  }
  function logout(){
    try{sessionStorage.removeItem(localProfile)}catch{}
  }
  const sidebar=<>
    <div className="side-logo"><Brand/><button className="icon-btn" onClick={()=>modal.current?.close()} aria-label="Cerrar menú de inversor"><X/></button></div>
    <span className="side-label">Área de inversor</span>
    <nav aria-label="Panel de inversor">
      {links.map(({label,href,icon:Icon})=>{
        const active=path===href || (href!=="/dashboard" && path.startsWith(href+"/"))
        return <Link key={href} href={href} className={active?"active":""} aria-current={active?"page":undefined} onClick={()=>modal.current?.close()}><Icon/>{label}</Link>
      })}
    </nav>
    <div className="sidebar-bottom">
      <Link href="/oportunidades"><ArrowUpRight/>Ver oportunidades</Link>
      <form method="post" action="/api/demo?salir=1" onSubmit={logout}><button type="submit"><LogOut/>Cerrar sesión</button></form>
    </div>
  </>
  return <InvestorContext.Provider value={{profile,save}}>
    <div className="investor">
      <aside className="investor-sidebar">{sidebar}</aside>
      <dialog className="side-dialog" ref={modal} onClose={()=>openMenu(false)} aria-label="Menú del área de inversor"><div className="investor-sidebar">{sidebar}</div></dialog>
      <div className="investor-content">
        <header className="investor-topbar">
          <button className="icon-btn" onClick={()=>{openMenu(true);modal.current?.showModal()}} aria-label="Abrir menú de inversor" aria-expanded={menuOpened}><Menu/></button>
          <span className="demo-badge"><i/>Modo demo</span>
          <Link className="profile-link" href="/dashboard/perfil" aria-label="Consultar mi perfil">
            <span>{profile.nombre} {profile.apellidos}</span><Avatar/>
          </Link>
        </header>
        <div className="investor-body">{children}
          <footer className="investor-foot"><span>Cartera ficticia con fines ilustrativos.</span><Link href="/contacto?interes=acceso">Contactar con Vitola <ArrowUpRight size={16}/></Link></footer>
        </div>
      </div>
    </div>
  </InvestorContext.Provider>
}
