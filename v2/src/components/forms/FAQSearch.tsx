"use client"

import {useState} from "react"
import { Search, X } from "lucide-react"
import { faq } from "@/data/faq"
import { Accordion } from "@/components/ui/Accordion"

const categories=["Todas",...new Set(faq.map(q=>q.group))]
const plain=(text:string)=>text.normalize("NFD").replace(/\p{Diacritic}/gu,"").toLowerCase().trim()

export default function FAQSearch(){
  const [query,setQuery]=useState("")
  const [category,choose]=useState("Todas")
  const visible=faq.filter(q=>(category==="Todas"||q.group===category)&&plain(q.question+" "+q.answer).includes(plain(query)))
  return <section className="wrap faq-index" aria-label="Buscar en preguntas frecuentes">
    <div className="faq-filters">
      <label className="faq-search"><Search size={19}/><span className="sr-only">Buscar preguntas</span>
        <input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar preguntas"/>
      </label>
      <div role="group" aria-label="Filtrar por tema">
        {categories.map(tag=><button type="button" key={tag} aria-pressed={category===tag} onClick={()=>choose(tag)}>{tag}</button>)}
      </div>
    </div>
    <div>
      <p className="sr-only" role="status">{visible.length} preguntas encontradas</p>
      {visible.length?<Accordion items={visible}/>:<div className="no-questions">
        <h2>Sin coincidencias</h2><p>Prueba con otra palabra o consulta todas las preguntas.</p>
        <button className="text-link" onClick={()=>{setQuery("");choose("Todas")}}>Quitar filtros <X size={16}/></button>
      </div>}
    </div>
  </section>
}
