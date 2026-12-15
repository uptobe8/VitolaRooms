import { PDFDocument,rgb,type RGB } from "pdf-lib"
import fontkit from "@pdf-lib/fontkit"
import { readFile } from "node:fs/promises"
import sharp from "sharp"
import path from "node:path"
import { picture,type Property } from "@/data/properties"
import { findHolding } from "@/data/portfolio"
import { money,pct } from "./format"
import { projectStages,projection,scenarios } from "./economics"

const ink=rgb(11/255,23/255,20/255)
const pine=rgb(21/255,43/255,35/255)
const lime=rgb(205/255,243/255,108/255)
const paper=rgb(244/255,245/255,239/255)
const secondary=rgb(.26,.32,.29)
const line=rgb(.77,.8,.755)

const A4:[number,number]=[595.28,841.89]
export const reportNames={ficha:"Ficha del proyecto",prevision:"Previsión económica",riesgos:"Riesgos de la operación",informe:"Informe de explotación"}
export type ReportKind=keyof typeof reportNames

export async function makeReport(p:Property,kind:ReportKind,index?:number){
  const pdf=await PDFDocument.create()
  const page=pdf.addPage(A4)
  const [w,h]=A4
  pdf.registerFontkit(fontkit)
  const sans=await pdf.embedFont(await readFile(path.resolve("public/fonts/DM-Sans-400.ttf")))
  const bold=await pdf.embedFont(await readFile(path.resolve("public/fonts/DM-Sans-600.ttf")))
  const m=45,usable=w-2*m
  const title=reportNames[kind]
  const holder=findHolding(p.slug)
  const entry=index!==undefined?holder?.history[index]:undefined
  const economy=projection(p)
  pdf.setTitle(`${p.name} · ${title}${entry?" · "+entry.label:""}`)
  pdf.setAuthor("Vitola Rooms")
  pdf.setLanguage("es-ES")
  const rect=(x:number,top:number,width:number,height:number,color:RGB)=>page.drawRectangle({x,y:h-top-height,width,height,color})
  const text=(s:string,x:number,top:number,size=11,heavy=false,color=ink,right=false)=>{
    const font=heavy?bold:sans
    const safe=s.replace(/[\u00A0\u202F]/g," ").replace(/−/g,"-")
    const pos=right?x-font.widthOfTextAtSize(safe,size):x
    page.drawText(safe,{x:pos,y:h-top-size,font,size,color})
  }
  let y=kind==="ficha"?140:148
  const section=(s:string)=>{
    text(s,m,y,15,true,pine)
    y+=27
  }
  const para=(s:string,space=kind==="ficha"?10:17)=>{
    const pieces=s.replace(/\u00a0/g," ").split(/\s+/)
    let current=""
    for(const word of pieces){
      const combined=(current?current+" ":"")+word
      if(sans.widthOfTextAtSize(combined,11)>usable){
        text(current,m,y,11,false,secondary)
        y+=16.3
        current=word
      }else current=combined
    }
    text(current,m,y,11,false,secondary)
    y+=16.3+space
  }
  const rows=(data:string[][],end=true)=>{
    const rowHeight=kind==="informe"?27:25.5
    for(let i=0;i<data.length;i++){
      const highlight=end&&i===data.length-1
      if(highlight)rect(m,y,usable,rowHeight,pine)
      else rect(m,y,usable,.6,line)
      text(data[i][0],m+10,y+7,10.5,highlight,highlight?paper:secondary)
      text(data[i][1],w-m-10,y+7,10.5,true,highlight?lime:ink,true)
      y+=rowHeight
    }
    if(!end)rect(m,y,usable,.6,line)
    y+=19
  }
  const summary=(values:[string,string][])=>{
    const col=usable/values.length
    rect(m,y,usable,63,pine)
    values.forEach(([label,value],i)=>{
      const left=m+col*i
      if(i)rect(left,y+12,.55,39,secondary)
      text(label,left+13,y+11,9,false,paper)
      text(value,left+13,y+26,16,true,lime)
    })
    y+=86
  }
  rect(0,0,w,h,paper)
  rect(0,0,w,123,ink)
  page.drawSvgPath("M0 3h9.2L22 30.3l-4.4 9.2zM13 3h8.8l6.5 13.6-4.5 9.6zM36.8 0H46L27.4 39.5h-9.2z",{x:m,y:h-24,scale:.45,color:lime})
  text("Vitola Rooms",m+28,25,13,true,paper)
  text(kind==="informe"?"ÁREA DE INVERSOR   /   DEMO":"PROYECTO ILUSTRATIVO",w-m,28,8.5,true,lime,true)
  text(title,m,57,24,true,paper)
  text(p.name+"   /   "+p.city+(entry?"   /   "+entry.label:""),m,93,11,false,lime)

  if(kind==="ficha"){
    const jpg=await sharp(path.join(process.cwd(),"public",picture(p))).resize(1080,268).jpeg({quality:86}).toBuffer()
    const img=await pdf.embedJpg(jpg)
    page.drawImage(img,{x:m,y:h-y-125,width:usable,height:125})
    y+=125
    summary([["Superficie",p.size+" m²"],["Habitaciones",String(p.prices.length)],["Inversión desde",money(p.minimum)],["Plazo estimado",p.horizon+" años"]])
    section("El inmueble")
    para(p.summary)
    section("La intervención")
    para(p.conversion)
    section("Estrategia de alquiler")
    para(p.strategy)
    section("Calendario previsto")
    rows(projectStages.map((s,i)=>[s,p.dates[i]]),false)
  }else if(kind==="prevision"){
    summary([["Capital del proyecto",money(economy.capital)],["Ingreso neto al mes",money(economy.monthly)],["Rentabilidad anual",pct(economy.rate)]])
    section("Capital inicial")
    rows([
      ["Adquisición",money(p.acquisition)],["Adecuación y mobiliario",money(p.improvements)],["Impuestos y gastos de compra",money(p.closing)],["Total",money(economy.capital)]
    ])
    section("Escenario base · detalle mensual")
    rows([
      ["Ingresos a plena ocupación",money(economy.potential)],
      ["Ingresos con una ocupación del "+pct(economy.occupancy),money(economy.gross)],
      ["Suministros, comunidad y seguros","- "+money(p.costs.operations)],
      ["Servicio de gestión","- "+money(p.costs.management)],
      ["Reserva de mantenimiento","- "+money(p.costs.reserve)],
      ["Beneficio distribuible previsto",money(economy.monthly)]
    ])
    section("Comparación de escenarios")
    rows(scenarios.map(s=>{
      const r=projection(p,s)
      return [s+"  /  Ocupación del "+pct(r.occupancy),money(r.monthly,true)+" al mes   /   "+pct(r.rate)+" anual"]
    }),false)
    para("Se aplican variaciones de -5 % y +5 % a las rentas base, con gastos constantes. La tasa anual es el beneficio mensual multiplicado por doce y dividido entre el capital total. No incluye revalorización ni impuestos personales.",0)
  }else if(kind==="riesgos"){
    section("Riesgo específico de "+p.name)
    para(p.risk)
    section("Vacancia e impagos")
    para("El escenario base presupone una ocupación del "+pct(p.occupancy)+". Una reducción de la demanda, los periodos entre contratos o el impago de una renta pueden disminuir el beneficio. Los costes fijos continúan aunque una habitación esté desocupada.")
    section("Obra, gastos y conservación")
    para("Los plazos dependen del estado real de la vivienda y de los permisos necesarios. Las averías, las obras de la comunidad y el coste de los suministros pueden superar las previsiones. La reserva de "+money(p.costs.reserve)+" al mes puede ser insuficiente.")
    section("Liquidez y precio de venta")
    para("El horizonte de "+p.horizon+" años es orientativo. La transmisión de una participación puede estar restringida y depender de encontrar un comprador. El precio de venta del inmueble podría ser inferior al de compra. No existe un derecho de reembolso inmediato.")
    section("Regulación y fiscalidad")
    para("Los cambios en la normativa de alquiler, urbanismo o habitabilidad pueden modificar los ingresos y los costes. La fiscalidad de los beneficios depende de la estructura de la inversión y de cada inversor.")
    section("Pérdida de capital")
    para("No se garantizan el cobro mensual, la rentabilidad, la venta ni la recuperación de lo aportado. Es posible perder todo el capital. Revisa las condiciones contractuales y consulta a un profesional independiente antes de adoptar una decisión.")
  }else{
    if(!holder||!entry)throw Error("Informe no disponible.")
    summary([["Capital invertido",money(holder.capital)],["Participación",pct(holder.share)],["Tu reparto",money(entry.amount,true)]])
    section("Cierre del inmueble · "+entry.closing)
    rows([
      ["Dormitorios en explotación",String(p.prices.length)],
      ["Ocupación del periodo",pct(entry.occupancy)],
      ["Alquileres cobrados",money(entry.gross,true)],
      ["Gastos operativos","- "+money(entry.expenses-p.costs.management-p.costs.reserve,true)],
      ["Gestión","- "+money(p.costs.management,true)],
      ["Reserva de mantenimiento","- "+money(p.costs.reserve,true)],
      ["Beneficio distribuible",money(entry.net,true)]
    ])
    section("Reparto individual")
    rows([
      ["Fecha de abono",entry.payment],
      ["Cálculo",money(entry.net,true)+" × "+pct(holder.share)],
      ["Importe del periodo",money(entry.amount,true)]
    ])
    section("Notas de gestión")
    para(entry.note)
    section("Alcance del informe")
    para("Este informe pertenece a una cartera de demostración. Las cantidades son ficticias, se muestran antes de impuestos personales y no acreditan una operación, un pago o una titularidad.",0)
  }
  if(y>780)throw new Error("El contenido supera el área de impresión. "+y)
  rect(m,784,usable,.65,line)
  text("Vitola Rooms   /   Información ilustrativa. No constituye una oferta ni garantiza resultados.",m,797,9,false,secondary)
  text("1 / 1",w-m,797,9,true,pine,true)
  return pdf.save()
}
