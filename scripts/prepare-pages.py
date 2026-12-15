from pathlib import Path
import re
root=Path('.')
def edit(path,fn):
 p=root/path;p.write_text(fn(p.read_text()))
Path('next.config.ts').write_text('''import type { NextConfig } from "next"
const config:NextConfig={output:"export",basePath:"/VitolaRooms",trailingSlash:true,reactStrictMode:true,poweredByHeader:false,devIndicators:false,experimental:{cpus:2},images:{unoptimized:true}}
export default config
''')
Path('src/middleware.ts').unlink()
import shutil
shutil.rmtree('src/app/api')
shutil.rmtree('src/app/documentos')
# Image component prefix for all original local assets, preserving source paths for report generator.
Path('src/components/ui/PagesImage.tsx').write_text('''import Image,{type ImageProps} from "next/image"
export default function PagesImage(props:ImageProps){const src=typeof props.src==="string"&&props.src.startsWith("/")?"/VitolaRooms"+props.src:props.src;return <Image {...props} src={src} unoptimized/>}
''')
for p in Path('src').rglob('*.tsx'):
 if p.name!='PagesImage.tsx':
  s=p.read_text(); s=s.replace('import Image from "next/image"','import Image from "@/components/ui/PagesImage"');p.write_text(s)
edit('src/app/layout.tsx',lambda s:s.replace('icon:"/favicon/','icon:"/VitolaRooms/favicon/'))
edit('src/lib/seo.ts',lambda s:s.replace('"http://localhost:3000"','"https://uptobe8.github.io/VitolaRooms/"').replace('canonical: path','canonical: "/VitolaRooms"+path').replace('url: path','url: "/VitolaRooms"+path').replace('url: image','url: "/VitolaRooms"+image').replace('images: [image]','images: ["/VitolaRooms"+image]'))
edit('src/app/robots.ts',lambda s:s.replace('new URL("/sitemap.xml"','new URL("/VitolaRooms/sitemap.xml"').replace('disallow:["/dashboard","/api/","/documentos/"]','disallow:["/VitolaRooms/dashboard/","/VitolaRooms/documentos/"]'))
edit('src/app/sitemap.ts',lambda s:s.replace('new URL(href,baseUrl)','new URL("/VitolaRooms"+href,baseUrl)'))
# Normalize the pathname for existing menu state after trailingSlash export.
for p in ['src/components/layout/Header.tsx','src/components/layout/Footer.tsx','src/components/dashboard/InvestorShell.tsx']:
 edit(p,lambda s:s.replace('usePathname()','(usePathname().replace(/\\/$/, "") || "/")'))
edit('src/app/oportunidades/page.tsx',lambda s:s.replace('import { connection } from "next/server"','import { Suspense } from "react"').replace('  await connection()\n','').replace('<Explorer/>','<Suspense><Explorer/></Suspense>'))
# Preserve query-driven pages as client content wrapped in Suspense, with server metadata.
def query_page(path,fn,params,expr):
 p=Path(path);s=p.read_text();m=re.search(r'^export const metadata=.*$',s,re.M);meta=m.group(0);s=s.replace(meta+'\n','');s=re.sub(r'^import \{ meta \} from "@/lib/seo"\n','',s,flags=re.M)
 s=re.sub(r'export default async function '+fn+r'\([^\n]*\)\{',f'export default function {fn}(){{',s)
 s=s.replace(params,expr);s='"use client"\nimport {useSearchParams} from "next/navigation"\n'+s
 p.with_name('Content.tsx').write_text(s)
 p.write_text('import {Suspense} from "react"\nimport Content from "./Content"\n'+('import {meta} from "@/lib/seo"\n' if 'meta(' in meta else '')+meta+'\nexport default function Page(){return <Suspense><Content/></Suspense>}\n')
query_page('src/app/contacto/page.tsx','Contact','const {inmueble,interes}=await searchParams','const q=useSearchParams();const inmueble=q.get("inmueble"),interes=q.get("interes")')
query_page('src/app/rentabilidad/page.tsx','Profitability','const initial=(await searchParams).inmueble','const initial=useSearchParams().get("inmueble")||undefined')
query_page('src/app/dashboard/documentacion/page.tsx','DocumentLibrary','const selected=(await searchParams).inmueble','const selected=useSearchParams().get("inmueble")||undefined')
edit('src/components/opportunities/Simulator.tsx',lambda s:s.replace('"/rentabilidad?inmueble="','"/VitolaRooms/rentabilidad/?inmueble="'))
# Demo is fictitious, so client-only session is sufficient; do not present as real authentication.
edit('src/app/acceso-inversor/page.tsx',lambda s:s.replace('import { cookies } from "next/headers"\n','').replace('import { dashboardPath,demoCookie } from "@/lib/demo"\n','').replace('export default async function Access({searchParams}:{searchParams:Promise<{volver?:string}>}){\n  const back=dashboardPath((await searchParams).volver)\n  const active=(await cookies()).get(demoCookie)?.value==="activa"','export default function Access(){').replace('<form action={"/api/demo?volver="+encodeURIComponent(back)} method="post">\n          <button type="submit" className="btn primary">{active?"Volver a mi panel":"Entrar en modo demo"}<MoveRight/></button>\n        </form>','<Link href="/dashboard" className="btn primary">Entrar en modo demo<MoveRight/></Link>'))
edit('src/app/dashboard/layout.tsx',lambda s:re.sub(r'^import .*from "(?:next/headers|next/navigation|@/lib/demo)"\n','',s,flags=re.M).replace('export default async function','export default function').replace('  if((await cookies()).get(demoCookie)?.value!=="activa")redirect("/acceso-inversor?volver="+encodeURIComponent(dashboardPath((await headers()).get("x-vitola-path"))))\n',''))
edit('src/components/dashboard/InvestorShell.tsx',lambda s:s.replace('function logout(){','function logout(){').replace('<form method="post" action="/api/demo?salir=1" onSubmit={logout}><button type="submit"><LogOut/>Cerrar sesión</button></form>','<Link href="/acceso-inversor" onClick={logout}><LogOut/>Cerrar sesión</Link>'))
edit('src/app/dashboard/propiedades/[slug]/page.tsx',lambda s:s.replace('import { investorDocs, findHolding, paymentDate }','import { investorDocs, findHolding, paymentDate, portfolio }').replace('type Props=','export function generateStaticParams(){return portfolio.map(h=>({slug:h.p.slug}))}\ntype Props='))
# No server or configured destination: visibly disable transmission, never invent successful registration.
edit('src/components/forms/ContactForm.tsx',lambda s:s.replace('disabled={busy}','disabled={true}').replace('{failure&&<p role="alert"','<p className="fine-print wide-field" role="status">Formulario no operativo en esta demostración estática. No se envían ni guardan datos.</p>\n    {failure&&<p role="alert"').replace('const response=await fetch("/api/contacto",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)})','const response=new Response(JSON.stringify({message:"Formulario no operativo en esta demostración estática."}),{status:503,headers:{"Content-Type":"application/json"}})'))
# Build real downloadable PDFs using original report logic.
edit('src/components/ui/Documents.tsx',lambda s:s.replace('href={item.href}','href={"/VitolaRooms"+item.href+".pdf"}'))
Path('scripts/build-documents.ts').write_text('''import {mkdir,writeFile} from "node:fs/promises"
import {properties} from "../src/data/properties"
import {portfolio} from "../src/data/portfolio"
import {makeReport,type ReportKind} from "../src/lib/report"
async function main(){for(const p of properties){const dir="public/documentos/"+p.slug;await mkdir(dir,{recursive:true});for(const kind of ["ficha","prevision","riesgos"] as ReportKind[])await writeFile(dir+"/"+kind+".pdf",await makeReport(p,kind));}for(const h of portfolio){for(const m of h.history)await writeFile("public/documentos/"+h.p.slug+"/informe-"+m.i+".pdf",await makeReport(h.p,"informe",m.i));}}
main().catch(e=>{console.error(e);process.exit(1)})
''')
