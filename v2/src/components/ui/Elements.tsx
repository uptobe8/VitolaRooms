import Link from "next/link"
import type { ReactNode } from "react"
import { ArrowUpRight, ArrowRight, ChevronRight } from "lucide-react"

export function ButtonLink({href,children,variant="primary",className="",icon="diagonal"}:{href:string,children:ReactNode,variant?:"primary"|"outline"|"dark",className?:string,icon?:"diagonal"|"right"|"none"}) {
  return <Link className={`btn ${variant==="outline"?"secondary":variant} ${className}`} href={href}>{children}
    {icon==="diagonal"?<ArrowUpRight/>:icon==="right"?<ArrowRight/>:null}</Link>
}

export function TextLink({href,children}:{href:string,children:ReactNode}) {
  return <Link href={href} className="text-link">{children}<ArrowUpRight size={18}/></Link>
}

export function Eyebrow({children}:{children:ReactNode}) {
  return <p className="eyebrow">{children}</p>
}

export function PageIntro({label,title,children,aside}:{label:string,title:ReactNode,children?:ReactNode,aside?:ReactNode}) {
  return <section className="page-intro wrap">
    <Eyebrow>{label}</Eyebrow>
    <div className="page-titles"><div><h1>{title}</h1>{children&&<div className="lead">{children}</div>}</div>{aside}</div>
  </section>
}

export function Breadcrumbs({items}:{items:{label:string,href?:string}[]}) {
  return <nav className="crumbs" aria-label="Migas de pan">{items.map(({label,href},i)=><span key={label}>
    {!!i&&<ChevronRight size={14}/>}{href?<Link href={href}>{label}</Link>:<span aria-current="page">{label}</span>}
  </span>)}</nav>
}

export function SectionHead({label,title,children}:{label:string,title:ReactNode,children?:ReactNode}) {
  return <div className="section-head"><div><Eyebrow>{label}</Eyebrow><h2>{title}</h2></div>{children}</div>
}

export function Closing({title="¿Dónde quieres invertir?",text="Explora las viviendas, consulta las previsiones y compara los proyectos a tu ritmo.",href="/oportunidades",cta="Ver oportunidades"}:{title?:string,text?:string,href?:string,cta?:string}) {
  return <section className="closing"><div className="wrap">
    <div><h2>{title}</h2><p>{text}</p></div>
    <ButtonLink href={href}>{cta}</ButtonLink>
  </div></section>
}
