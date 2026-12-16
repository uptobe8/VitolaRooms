import type { Property } from "@/data/properties"

export function projectDocuments(p:Property) {
  return [
    {id:"ficha", title:"Ficha del proyecto", subtitle:p.name, href:`/documentos/${p.slug}/ficha`},
    {id:"prevision", title:"Previsión económica", subtitle:"Tres escenarios de alquiler", href:`/documentos/${p.slug}/prevision`},
    {id:"riesgos", title:"Riesgos de la operación", subtitle:"Factores que pueden afectar a la inversión", href:`/documentos/${p.slug}/riesgos`}
  ]
}
