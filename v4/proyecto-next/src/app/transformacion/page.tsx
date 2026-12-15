import ApartmentPlan from "@/components/three/ApartmentPlan"
import { PageIntro, Closing } from "@/components/ui/Elements"
import { properties } from "@/data/properties"
import { meta } from "@/lib/seo"
export const metadata=meta("Transformación inmobiliaria","Explora en 3D cómo evolucionan las habitaciones, los acabados y la luz en cinco fases.","/transformacion")
export default async function Transformation({searchParams}:{searchParams:Promise<{fase?:string}>}){
  const n=Number((await searchParams).fase)
  const initial=Number.isInteger(n)&&n>=0&&n<=4?n:4
  return <>
    <PageIntro label="Transformación inmobiliaria" title={<>De la distribución <em>al detalle</em></>}>Explora la intervención paso a paso. Este modelo interactivo representa otra distribución de cuatro dormitorios basada en la simulación de Málaga Centro.</PageIntro>
    <section id="modelo" className="wrap pb-20" aria-label="Transformación tridimensional"><ApartmentPlan initial={initial} key={initial} transform property={properties[2]}/></section>
    <Closing title="Entra en la vivienda" text="Recorre las estancias de Chamberí Central a través de sus conexiones." href="/experiencias" cta="Comenzar la visita"/>
  </>
}
