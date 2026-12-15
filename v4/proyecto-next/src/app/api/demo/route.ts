import { NextResponse } from "next/server"
import { demoCookie,dashboardPath } from "@/lib/demo"

export async function POST(request:Request){
  if(request.headers.get("sec-fetch-site")==="cross-site")return new Response(null,{status:403})
  const url=new URL(request.url)
  const close=url.searchParams.get("salir")==="1"
  const destination=close?"/acceso-inversor":dashboardPath(url.searchParams.get("volver"))
  const response=new NextResponse(null,{status:303,headers:{Location:destination,"Cache-Control":"no-store"}})
  response.cookies.set(demoCookie,close?"":"activa",{
    httpOnly:true,secure:url.protocol==="https:"||request.headers.get("x-forwarded-proto")==="https",
    path:"/",sameSite:"lax",...(close?{maxAge:0}:{})
  })
  return response
}
