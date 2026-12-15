import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Bath, BedDouble, MapPin, Scan, TriangleAlert } from "lucide-react"
import { ButtonLink, Breadcrumbs, Eyebrow, Closing, TextLink } from "@/components/ui/Elements"
import { Accordion } from "@/components/ui/Accordion"
import Documents from "@/components/ui/Documents"
import { Status, Funding } from "@/components/opportunities/PropertyCard"
import { EconomicTables } from "@/components/opportunities/EconomicTables"
import Compare from "@/components/opportunities/Compare"
import Gallery from "@/components/opportunities/Gallery"
import ApartmentPlan from "@/components/three/ApartmentPlan"
import { properties, findProperty, detailPath, picture, inquiry } from "@/data/properties"
import { faq } from "@/data/faq"
import { meta } from "@/lib/seo"
import { projection, projectStages } from "@/lib/economics"
import { projectDocuments } from "@/lib/documents"
import { money, pct,two } from "@/lib/format"

type Props={params:Promise<{slug:string}>}
export function generateStaticParams(){return properties.map(({slug})=>({slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const p=findProperty((await params).slug)
  if(!p)return {}
  return meta(`${p.name}, ${p.city}`, p.summary,detailPath(p),picture(p))
}

export default async function Project({params}:Props){
  const p=findProperty((await params).slug)
  if(!p)notFound()
  const {monthly,rate,capital}=projection(p)
  const questions=[
    {question:p.question[0],answer:p.question[1]},
    {question:`¿Qué representa la previsión de ${money(monthly)} al mes?`,answer:`Es el beneficio mensual de la vivienda completa en el escenario base, una vez descontados gastos y reservas. Se calcula con una ocupación del ${pct(p.occupancy)}. El reparto individual depende del capital que hayas aportado y del resultado real del mes.`},
    {question:"¿Qué horizonte tiene el proyecto?",answer:`El plan plantea un plazo de ${p.horizon} años. No hay una fecha de venta asegurada. Una salida anticipada dependería de las condiciones de transmisión y de que exista un comprador.`},
    faq[4],faq[11]
  ]
  return <>
    <div className="wrap listing">
      <Breadcrumbs items={[{href:"/",label:"Inicio"},{href:"/oportunidades", label:"Oportunidades"},{label:p.name}]}/>
      <div className="listing-head">
        <div><h1>{p.name}</h1>
          <div className="listing-meta"><span><MapPin/>{p.area}, {p.city}</span><span><Scan/>{p.size} m²</span><span><BedDouble/>{p.prices.length} habitaciones</span><span><Bath/>{p.baths} baños</span></div>
        </div>
        <Status property={p}/>
      </div>
      <Gallery property={p}/>
      {p.slug==="chamberi-central"&&<TextLink href="/experiencias">Visitar las estancias</TextLink>}
      <div className="gallery-note"><span>Recreación ilustrativa · Sin oferta de inversión</span><Link href="#plano">Explorar plano 3D ↓</Link></div>
      <div className="listing-summary">
        <div>
          <Eyebrow>Resumen ejecutivo</Eyebrow>
          <h2>El inmueble</h2>
          <p>{p.summary}</p>
          <h3>Ubicación y demanda</h3>
          <p>{p.location}</p>
          <h3>Estrategia de alquiler</h3>
          <p>{p.strategy}</p>
        </div>
        <aside className="investment-box">
          <div className="headline-rate"><strong>{pct(rate)}</strong><span>Rentabilidad anual estimada</span></div>
          <dl>
            <div><dt>Inversión mínima</dt><dd>{money(p.minimum)}</dd></div>
            <div><dt>Beneficio estimado del inmueble</dt><dd>{money(monthly)}/mes</dd></div>
            <div><dt>Horizonte previsto</dt><dd>{p.horizon} años</dd></div>
            <div><dt>Capital total</dt><dd>{money(capital)}</dd></div>
          </dl>
          <Funding property={p}/>
          <ButtonLink href={inquiry(p)}>Solicitar información</ButtonLink>
          <p className="fine-print">Proyecto ilustrativo. El capital y la rentabilidad no están garantizados.</p>
        </aside>
      </div>
      <section id="plano" className="listing-part">
        <Eyebrow>Distribución</Eyebrow>
        <h2>Explora la <em>vivienda</em></h2>
        <ApartmentPlan property={p}/>
      </section>
      <section className="listing-part listed-change">
        <div>
          <Eyebrow>Antes y después</Eyebrow>
          <h2>La <em>transformación</em></h2>
          <p>{p.conversion}</p>
          <TextLink href="/gestion-integral">Cómo gestionamos la vivienda</TextLink>
        </div>
        <Compare property={p}/>
      </section>
      <section className="listing-part" id="proyeccion">
        <Eyebrow>Escenario base</Eyebrow>
        <h2>Proyección <em>económica</em></h2>
        <EconomicTables property={p}/>
        <div className="forecast-end">
          <p className="fine-print">La rentabilidad anual prevista divide el beneficio distribuible de doce meses de explotación entre el capital total. No incorpora una posible variación del precio de venta ni tu fiscalidad personal.</p>
          <ButtonLink href={"/rentabilidad?inmueble="+p.slug+"#simulador"} variant="outline">Simular mi inversión</ButtonLink>
        </div>
      </section>
      <section className="listing-part">
        <Eyebrow>Plan de ejecución</Eyebrow>
        <h2>Calendario previsto</h2>
        <ol className="schedule">
          {projectStages.map((stage,i)=><li key={stage}><span>{two(i+1)}</span><strong>{stage}</strong><span>{p.dates[i]}</span></li>)}
        </ol>
      </section>
      <section className="listing-part paperwork">
        <div>
          <Eyebrow>Documentación</Eyebrow>
          <h2>Informes del proyecto</h2>
          <Documents items={projectDocuments(p)}/>
        </div>
        <div className="caution"><TriangleAlert/><h3>Riesgos de la operación</h3>
          <p>{p.risk}</p>
          <p>La vacancia, los impagos y los cambios de mercado o de normativa pueden reducir el retorno y dificultar la venta. Puedes perder parte o todo el capital.</p>
          <TextLink href="/terminos-de-inversion">Términos de inversión</TextLink>
        </div>
      </section>
      <section className="listing-part home-faq">
        <div><Eyebrow>{p.name}</Eyebrow><h2>Preguntas <em>frecuentes</em></h2></div>
        <Accordion items={questions}/>
      </section>
    </div>
    <Closing title={"¿Te interesa " + p.name + "?"} text="Cuéntanos qué necesitas saber de esta vivienda y te orientaremos sobre el proyecto." href={inquiry(p)} cta="Solicitar información"/>
  </>
}
