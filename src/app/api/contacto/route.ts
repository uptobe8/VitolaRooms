import { z } from "zod"
import { contactSchema } from "@/lib/contact"
import { acceptRequest, registerContact } from "@/lib/inbox"

export const runtime="nodejs"

const reply=(body:unknown,status:number)=>Response.json(body,{status,headers:{"Cache-Control":"no-store"}})
const limited=()=>reply({message:"Has enviado varias solicitudes seguidas. Vuelve a intentarlo en 15 minutos."},429)
const maxBytes=16384

export async function POST(request:Request) {
  const headers=request.headers
  if(headers.get("sec-fetch-site")==="cross-site")return reply({message:"Envía la consulta desde la página de contacto."},403)
  if(headers.get("content-type")?.split(";")[0]!=="application/json")return reply({message:"Formato de consulta no admitido."},415)
  if(!acceptRequest("global",300))return limited()
  if(Number(headers.get("content-length"))>maxBytes)return reply({message:"La consulta es demasiado larga."},413)
  let data:unknown
  try{
    const reader=request.body?.getReader()
    if(!reader)throw new Error()
    let bytes=0
    const chunks:Uint8Array[]=[]
    while(true){
      const {done,value}=await reader.read()
      if(done)break
      bytes+=value.length
      if(bytes>maxBytes){await reader.cancel();return reply({message:"La consulta es demasiado larga."},413)}
      chunks.push(value)
    }
    data=JSON.parse(Buffer.concat(chunks).toString("utf8"))
  }catch{return reply({message:"No se ha podido leer la consulta."},400)}
  const parsed=contactSchema.safeParse(data)
  if(!parsed.success)return reply({message:"Revisa los datos del formulario.",errors:z.flattenError(parsed.error).fieldErrors},422)
  if(!acceptRequest(parsed.data.email,5))return limited()
  try{
    const referencia=await registerContact(parsed.data)
    return reply({referencia},201)
  }catch{
    return reply({message:"No se ha podido registrar la solicitud. Conservamos el formulario en pantalla para que puedas volver a intentarlo."},503)
  }
}
