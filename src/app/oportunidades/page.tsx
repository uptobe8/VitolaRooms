import { connection } from "next/server"
import { PageIntro, Closing } from "@/components/ui/Elements"
import { meta } from "@/lib/seo"
import Explorer from "@/components/opportunities/Explorer"

export const metadata=meta("Oportunidades de inversión","Compara viviendas en Madrid, Valencia, Barcelona y Málaga según el importe mínimo, la rentabilidad prevista y el estado de cada operación.","/oportunidades")

export default async function Opportunities(){
  await connection()
  return <>
    <PageIntro label="Cartera inmobiliaria" title={<>Oportunidades <em>de inversión</em></>}>
      Compara viviendas, costes y previsiones de alquiler. Los proyectos son ilustrativos y las rentabilidades estimadas no están garantizadas.
    </PageIntro>
    <Explorer/>
    <Closing title="¿Quieres comparar escenarios?" text="Elige una vivienda y comprueba cómo cambiaría tu parte del beneficio al variar la ocupación y el precio del alquiler." href="/rentabilidad" cta="Simular mi inversión"/>
  </>
}
