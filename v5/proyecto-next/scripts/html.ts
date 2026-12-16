import { build } from "esbuild"
import { cp, mkdir, writeFile, readFile, readdir } from "node:fs/promises"
import path from "node:path"
import { properties } from "../src/data/properties"
import { navigation,company,extra,legal } from "../src/content/nav"
import { makeReport } from "../src/lib/report"

const folder="HTML/web"
const pages=[...navigation,...company,...extra,...legal,{href:"/acceso-inversor",label:"Acceso inversor"}]
const routes=[...pages,...properties.map(p=>({href:"/oportunidades/"+p.slug,label:p.name}))]
const name=(route:string)=>route==="/"? "index.html": "web/"+route.slice(1).replaceAll("/","-")+".html"

async function main(){
  await mkdir(folder+"/documentos",{recursive:true})
  for(const key of ["images","fonts","favicon"])await cp("public/"+key,folder+"/"+key,{recursive:true})
  const dir=".next/static/css"
  const css=await Promise.all((await readdir(dir)).filter(f=>f.endsWith(".css")).sort().map(f=>readFile(dir+"/"+f,"utf8")))
  if(!css.length)throw Error("Ejecuta npm run build antes de generar la copia local.")
  const sheet=css.join("\n").replaceAll("/images/","./images/").replace(/@font-face\s*\{[^}]*\}/g,"")
  await writeFile(folder+"/sitio.css",`@font-face{font-family:Manrope;src:url("./fonts/Manrope.woff2") format("woff2");font-weight:200 800;font-display:swap}:root{--font-manrope:Manrope}${sheet}`)
  for(const {href,label} of routes){
    const base=href==="/"?"./web/":"./"
    await writeFile("HTML/"+name(href),`<!doctype html>
<html lang="es" data-page="${href}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#F4F5EF">
<title>${label} · Vitola Rooms</title>
<link rel="icon" href="${base}favicon/vitola.svg">
<link rel="stylesheet" href="${base}sitio.css">
<script defer src="${base}sitio.js"></script></head>
<body><div id="vitola"></div><noscript>Activa JavaScript para explorar las viviendas y utilizar el simulador.</noscript></body></html>`)
  }
  const imports=pages.map(({href},i)=>`import Page${i} from "@/app${href==="/"?"":href}/page"`).join("\n")
  const map=pages.map(({href},i)=>`"${href}":Page${i}`).join(",")
  const app=`
  import {createRoot} from "react-dom/client"
  import Header from "@/components/layout/Header"
  import Footer from "@/components/layout/Footer"
  import Listing from "@/app/oportunidades/[slug]/page"
  ${imports}
  const route=document.documentElement.dataset.page
  const page=({${map}})[route]||Listing
  const input={params:Promise.resolve({slug:route.split('/').pop()}),searchParams:Promise.resolve(Object.fromEntries(new URLSearchParams(location.search)))}
  Promise.resolve(page(input)).then(body=>{
    createRoot(document.getElementById("vitola")).render(<><a className="skip" href="#contenido">Saltar al contenido</a><Header/><main id="contenido">{body}</main><Footer/></>)
    if(location.hash)requestAnimationFrame(()=>requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView()))
  })`
  const shims:Record<string,string>={
    "next/link":`const paths=${JSON.stringify(Object.fromEntries(routes.map(r=>[r.href,name(r.href)])))}
      export default function Link({href,...props}){
        const route=href.split(/[?#]/)[0]
        if(paths[route]){
          const root=document.documentElement.dataset.page==="/"?"./":"../"
          href=root+paths[route]+href.slice(route.length)
        }
        return <a {...props} href={href}/>
      }`,
    "next/image":`export default function Image({src,alt,fill,sizes,priority,quality,style,...props}){
      const base=document.documentElement.dataset.page==="/"? "./web":"."
      return <img {...props} src={base+src} alt={alt} style={{...(fill?{position:"absolute",inset:0,width:"100%",height:"100%"}:{}),...style}}/>
    }`,
    "next/navigation":`export const usePathname=()=>document.documentElement.dataset.page
      export const useSearchParams=()=>new URLSearchParams(location.search)
      export const useRouter=()=>({})
      export function notFound(){throw new Error("Vivienda inexistente")}`,
    "next/headers":"export const cookies=async()=>new Map()",
    "next/server":"export const connection=async()=>{}",
    "next/dynamic":`import {lazy,Suspense} from "react"
      export default function dynamic(load,{loading:View}){const Component=lazy(load);return props=><Suspense fallback={<View/>}><Component {...props}/></Suspense>}`
  }
  await build({
    stdin:{contents:app,resolveDir:process.cwd(),loader:"tsx"},bundle:true,minify:true,jsx:"automatic",
    platform:"browser",format:"iife",target:"es2020",outfile:folder+"/sitio.js",
    define:{"process.env.NODE_ENV":'"production"',"process.env.NEXT_PUBLIC_OFFLINE":"true","process.env":"{}"},
    plugins:[{name:"local",setup(b){
      b.onResolve({filter:/^next\//},({path})=>({path,namespace:"local"}))
      b.onLoad({filter:/.*/,namespace:"local"},args=>({loader:"tsx",contents:shims[args.path],resolveDir:path.resolve(".")}))
    }}]
  })
  for(const p of properties)for(const kind of ["ficha","riesgos","prevision"] as const){
    await writeFile(folder+"/documentos/"+p.slug+"-"+kind+".pdf",await makeReport(p,kind))
  }
  console.log(routes.length+" páginas públicas en HTML/index.html")
}
void main()
