import {mkdir,writeFile} from "node:fs/promises"
import {properties} from "../src/data/properties"
import {portfolio} from "../src/data/portfolio"
import {makeReport,type ReportKind} from "../src/lib/report"
async function main(){for(const p of properties){const dir="public/documentos/"+p.slug;await mkdir(dir,{recursive:true});for(const kind of ["ficha","prevision","riesgos"] as ReportKind[])await writeFile(dir+"/"+kind+".pdf",await makeReport(p,kind));}for(const h of portfolio){for(const m of h.history)await writeFile("public/documentos/"+h.p.slug+"/informe-"+m.i+".pdf",await makeReport(h.p,"informe",m.i));}}
main().catch(e=>{console.error(e);process.exit(1)})
