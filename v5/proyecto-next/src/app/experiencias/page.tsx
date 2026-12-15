import Tour from "@/components/three/Tour"
import { PageIntro, Closing } from "@/components/ui/Elements"
import { meta } from "@/lib/seo"
export const metadata=meta("Visita por estancias","Recorre las zonas comunes, el dormitorio y el espacio de trabajo de una vivienda ilustrativa.","/experiencias")
export default function Experience(){return <>
  <PageIntro label="Visita por estancias" title={<>Chamberí <em>Central</em></>}>Pulsa los puntos de paso para moverte por el interior o elige una estancia en el mapa. Las vistas son recreaciones de una vivienda ilustrativa.</PageIntro>
  <Tour/>
  <Closing title="Explora el plano interactivo" text="Gira la vivienda y selecciona sus dormitorios para conocer la distribución." href="/oportunidades/chamberi-central#plano" cta="Ver en 3D"/>
</>}
