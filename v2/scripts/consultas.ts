import { readdir,readFile } from "node:fs/promises"
import path from "node:path"
import {inboxFolder} from "../src/lib/inbox"

async function list(){
  const folder=inboxFolder()
  const files=await readdir(folder).catch(error=>{
    if(error.code==="ENOENT")return [] as string[]
    throw error
  })
  const id=process.argv[2]?.toUpperCase()
  const records=[]
  for(const file of files.filter(f=>f.endsWith(".json"))){
    const record=JSON.parse(await readFile(path.join(folder,file),"utf8"))
    if(!id||record.referencia===id) records.push(record)
  }
  if(!records.length)console.log("Sin consultas.")
  else if(id)console.log(records)
  else console.table(records.map(({fecha,referencia,interes})=>({fecha,referencia,interes})).sort((a,b)=>b.fecha.localeCompare(a.fecha)))
}
void list()
