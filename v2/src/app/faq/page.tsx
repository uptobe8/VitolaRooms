import FAQSearch from "@/components/forms/FAQSearch"
import { Closing, PageIntro } from "@/components/ui/Elements"
import { faq } from "@/data/faq"
import { meta } from "@/lib/seo"

export const metadata=meta("Preguntas frecuentes","Resuelve dudas sobre la participación inmobiliaria, las rentas, el importe mínimo, la gestión y los riesgos de invertir en una vivienda.","/faq")

export default function FAQPage(){
  const data={"@context":"https://schema.org","@type":"FAQPage",mainEntity:faq.map(f=>({"@type":"Question",name:f.question,acceptedAnswer:{"@type":"Answer",text:f.answer}}))}
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,"\\u003c")}}/>
    <PageIntro label="Centro de ayuda" title={<>Preguntas <em>frecuentes</em></>}>Desde la primera participación hasta el reparto de beneficios, encuentra respuestas sobre la inversión y la gestión de cada vivienda.</PageIntro>
    <FAQSearch/>
    <Closing title="¿Tienes otra pregunta?" text="Escríbenos y cuéntanos qué parte del modelo te gustaría conocer con más detalle." href="/contacto" cta="Enviar una consulta"/>
  </>
}
