"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, ChevronDown, Menu, UserRound, X } from "lucide-react"
import { navigation, company, extra } from "@/content/nav"
import { Brand } from "@/components/ui/Brand"

export default function Header(){
  const path = usePathname()
  const [more,setMore]=useState(false)
  const [scrolled,setScrolled]=useState(false)
  const [mobile,setMobile]=useState(false)
  const moreRef=useRef<HTMLDivElement>(null)
  const menuRef=useRef<HTMLDialogElement>(null)
  const close=useCallback(()=>{
    setMore(false)
    setMobile(false)
    menuRef.current?.close()
  },[])
  useEffect(()=>{close()},[path,close])
  useEffect(()=>{
    const update=()=>setScrolled(window.scrollY>35)
    const resize=()=>{if(window.innerWidth>1160)close()}
    const outside=(e:PointerEvent)=>{if(!moreRef.current?.contains(e.target as Node)) setMore(false)}
    const esc=(e:KeyboardEvent)=>{if(e.key==="Escape" && more){setMore(false);moreRef.current?.querySelector("button")?.focus()}}
    update()
    window.addEventListener("scroll",update,{passive:true})
    window.addEventListener("resize",resize)
    document.addEventListener("pointerdown",outside)
    document.addEventListener("keydown",esc)
    return ()=>{
      window.removeEventListener("scroll",update)
      window.removeEventListener("resize",resize)
      document.removeEventListener("pointerdown",outside)
      document.removeEventListener("keydown",esc)
    }
  },[more,close])
  if(path.startsWith("/dashboard"))return null
  const active=(href:string)=>path===href || (href!=="/" && path.startsWith(href+"/"))
  const link=({href,label}:{href:string,label:string})=><Link className={active(href)?"current":""} href={href} key={href} onClick={close} aria-current={path===href?"page":undefined}>{label}</Link>
  return <header className={`site-header ${scrolled?"scrolled":""} ${path==="/"?"over-hero":""}`}>
    <div className="wrap header-inner">
      <Brand onClick={close}/>
      <nav className="desktop-nav" aria-label="Navegación principal">
        {navigation.map(link)}
        {link(company[1])}
        <div className="nav-more" ref={moreRef} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setMore(false)}}>
          <button type="button" className={company.some(i=>active(i.href))?"current":""} aria-expanded={more} aria-controls="company-menu" onClick={()=>setMore(!more)}>Sobre nosotros <ChevronDown size={15}/></button>
          <div className="sub-nav" hidden={!more} id="company-menu">{[company[0],...extra.slice(0,3)].map(link)}</div>
        </div>
        {link({...company[2],label:"FAQ"})}{link(company[3])}
      </nav>
      <div className="header-actions">
        <Link className="access" href="/acceso-inversor"><UserRound size={17}/><span>Acceso inversor</span></Link>
        <Link className="register" href="/registro">Crear cuenta</Link>
        <button className="open-nav" type="button" aria-expanded={mobile} aria-label="Abrir menú" onClick={()=>{setMobile(true);menuRef.current?.showModal()}}><Menu/></button>
      </div>
    </div>
    <dialog className="mobile-nav" ref={menuRef} onClose={()=>setMobile(false)} aria-label="Menú principal">
      <div className="wrap header-inner"><Brand onClick={close}/><button type="button" className="icon-btn" onClick={close} aria-label="Cerrar menú"><X/></button></div>
      <nav className="wrap" aria-label="Navegación móvil">
        {[...navigation,...company,...extra].map(link)}
        <Link className="btn primary" href="/acceso-inversor" onClick={close}>Acceso inversor<ArrowUpRight/></Link>
      </nav>
    </dialog>
  </header>
}
