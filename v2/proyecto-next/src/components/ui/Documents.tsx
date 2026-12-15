import { Download, FileText } from "lucide-react"

export type DocumentItem={id:string,title:string,subtitle:string,href:string}
export default function Documents({items}:{items:DocumentItem[]}){
  return <ul className="doc-list">{items.map(item=><li key={item.id}>
    <a href={process.env.NEXT_PUBLIC_OFFLINE?"./documentos/"+item.href.split("/").slice(-2).join("-")+".pdf":item.href} download aria-label={"Descargar " + item.title + " en PDF"}>
      <span className="doc-icon"><FileText/></span>
      <span className="doc-title"><strong>{item.title}</strong><small>{item.subtitle} · PDF</small></span>
      <Download size={20}/>
    </a>
  </li>)}</ul>
}
