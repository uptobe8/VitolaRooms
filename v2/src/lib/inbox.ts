import { randomUUID, createHash } from "node:crypto"
import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"
import { privacyVersion, type Contact } from "./contact"

const requests=new Map<string,number[]>()
const period=15*60*1000

export function acceptRequest(key:string,limit:number,now=Date.now()){
  const id=createHash("sha256").update(key).digest("hex")
  for(const [k,times] of requests){
    if((times.at(-1)??0)<=now-period)requests.delete(k)
  }
  const recent=(requests.get(id)||[]).filter(t=>t>now-period)
  if(recent.length>=limit||requests.size>=5000)return false
  requests.set(id,[...recent,now])
  return true
}

export function inboxFolder(root=process.env.VITOLA_DATA_DIR||".vitola"){
  const folder=path.resolve(root,"consultas")
  for(const unsafe of ["public",".next","src"]){
    const from=path.relative(path.resolve(unsafe),folder)
    if(!from||(!from.startsWith(".."+path.sep)&&from!==".."))throw Error("Directorio de datos no admitido.")
  }
  return folder
}

export async function registerContact(data:Contact,folder=inboxFolder()) {
  await mkdir(folder,{recursive:true,mode:0o700})
  const id=randomUUID()
  const record={
    referencia:"VR-"+id.slice(0,8).toUpperCase(),
    fecha:new Date().toISOString(),versionPrivacidad:privacyVersion,
    ...data,website:undefined,inmueble:data.interes==="inmueble"?data.inmueble:undefined
  }
  await writeFile(path.join(folder,id+".json"),JSON.stringify(record,null,2)+"\n",{flag:"wx",mode:0o600})
  return record.referencia
}
