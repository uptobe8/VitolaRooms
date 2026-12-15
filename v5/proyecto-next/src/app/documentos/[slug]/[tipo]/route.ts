import { cookies } from "next/headers"
import { findProperty } from "@/data/properties"
import { findHolding } from "@/data/portfolio"
import { demoCookie } from "@/lib/demo"
import { makeReport, type ReportKind } from "@/lib/report"

export const runtime="nodejs"
export async function GET(_request:Request,{params}:{params:Promise<{slug:string,tipo:string}>}){
  const {slug,tipo}=await params
  const p=findProperty(slug)
  const monthly=/^informe-([0-9]|1[01])$/.exec(tipo)
  if(!p||(!monthly&&!["ficha","prevision","riesgos"].includes(tipo)))return new Response(null,{status:404})
  if(monthly){
    if((await cookies()).get(demoCookie)?.value!=="activa")return new Response(null,{status:403})
    if(!findHolding(p.slug))return new Response(null,{status:404})
  }
  const bytes=await makeReport(p,monthly?"informe":tipo as ReportKind,monthly?Number(monthly[1]):undefined)
  return new Response(new Uint8Array(bytes),{headers:{
    "Content-Type":"application/pdf","Content-Disposition":`attachment; filename="vitola-${slug}-${tipo}.pdf"`,
    "Cache-Control":monthly?"private, no-store":"public, max-age=3600",
    "X-Robots-Tag":"noindex"
  }})
}
