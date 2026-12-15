"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUp } from "lucide-react"
import { navigation, company, legal, extra } from "@/content/nav"
import { Brand } from "@/components/ui/Brand"

export default function Footer() {
  const pathname = usePathname()
  if(pathname.startsWith("/dashboard"))return null
  return <footer className="site-footer">
    <div className="wrap">
      <div className="footer-main">
        <div><Brand/><p>Inversión inmobiliaria por participaciones.<br/>Viviendas para vivir y para invertir.</p></div>
        <nav aria-label="Inversión"><strong>Invertir</strong>{[...navigation.slice(1),extra[2],extra[3]].map(l=><Link href={l.href} key={l.href}>{l.label}</Link>)}<Link href="/acceso-inversor">Acceso inversor</Link></nav>
        <nav aria-label="Vitola Rooms"><strong>Vitola Rooms</strong>{[...company,...extra.slice(0,2)].map(l=><Link href={l.href} key={l.href}>{l.label}</Link>)}</nav>
        <button className="icon-btn" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})} aria-label="Volver arriba"><ArrowUp/></button>
      </div>
      <p className="risk-note">Los proyectos, imágenes y datos económicos son ilustrativos. Las previsiones de rentabilidad y ocupación no están garantizadas. Invertir en inmuebles implica riesgo de iliquidez y de pérdida parcial o total del capital. Esta web es informativa y no permite formalizar inversiones.</p>
      <div className="footer-bar"><span>© {new Date().getFullYear()} Vitola Rooms</span>
      <nav aria-label="Información legal">{legal.map(l=><Link href={l.href} key={l.href}>{l.label}</Link>)}</nav></div>
    </div>
  </footer>
}
