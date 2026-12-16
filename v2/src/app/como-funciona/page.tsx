import Journey from "@/components/home/Journey"
import { Closing, PageIntro } from "@/components/ui/Elements"
import { meta } from "@/lib/seo"

export const metadata=meta("Cómo funciona","Desde la selección del inmueble y la inversión por participaciones hasta el reparto mensual de beneficios y el seguimiento en tu cartera.","/como-funciona")

export default function How(){
  return <>
    <PageIntro label="Cómo funciona" title={<>Un proceso claro, un activo real, <em>una gestión profesional</em></>}>
      Cada proyecto empieza con una vivienda y una pregunta. ¿Cómo convertirla en un buen hogar para sus residentes y en una inversión que se pueda seguir mes a mes?
    </PageIntro>
    <Journey/>
    <Closing/>
  </>
}
