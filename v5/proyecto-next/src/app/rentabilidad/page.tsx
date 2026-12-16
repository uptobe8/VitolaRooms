import Simulator from "@/components/opportunities/Simulator"
import { Closing, PageIntro, Eyebrow, TextLink } from "@/components/ui/Elements"
import { Accordion } from "@/components/ui/Accordion"
import { meta } from "@/lib/seo"

export const metadata=meta("Rentabilidad y simulador de inversión","Calcula una estimación del reparto mensual según la vivienda, tu aportación y la ocupación. Revisa costes y compara tres escenarios de alquiler.","/rentabilidad")

export default async function Profitability({searchParams}:{searchParams:Promise<{inmueble?:string}>}){
  const initial=(await searchParams).inmueble
  return <>
    <PageIntro label="Rentabilidad" title={<>¿Cuánto podrías <em>recibir?</em></>}>
      Elige una vivienda, ajusta tu aportación y compara el efecto de la ocupación y el precio del alquiler en tu parte del beneficio.
    </PageIntro>
    <Simulator initial={initial} key={initial}/>
    <section className="wrap section-pad home-faq">
      <div><Eyebrow>Reparto y seguimiento</Eyebrow><h2>Entiende <em>las cifras</em></h2><TextLink href="/acceso-inversor">Conocer el área de inversor</TextLink></div>
      <Accordion firstOpen items={[
        {question:"¿De dónde salen los ingresos?",answer:"Cada habitación tiene una renta. La suma de todas es el alquiler potencial del inmueble. Para estimar lo que se cobrará aplicamos la previsión de ocupación. En la gestión real se parte de las rentas efectivamente cobradas."},
        {question:"¿Qué costes se descuentan?",answer:"Los gastos operativos recogen suministros, comunidad, seguros y otros gastos ordinarios de la vivienda. A estos se añaden el coste del servicio de gestión y una reserva para mantenimiento. Un imprevisto puede superar la reserva y reducir el reparto."},
        {question:"¿Qué se distribuye cada mes?",answer:"Si los cobros superan los costes y las reservas y se cumplen las condiciones de la operación, el beneficio disponible se reparte según la participación. Por ejemplo, con un 2 % del capital y 3.000 € distribuibles, tu parte sería de 60 € antes de impuestos."},
        {question:"¿Cómo se calcula la rentabilidad anual?",answer:"Se multiplica el beneficio neto mensual previsto por doce y se divide entre el capital total, incluidos compra, adecuación, gastos e impuestos de adquisición. Se expresa en porcentaje. No se incluyen revalorización, venta ni impuestos personales."},
        {question:"¿Cómo se comprueban los resultados?",answer:"En el área de inversor puedes seguir la ocupación, ver el histórico de repartos y descargar los informes de cada mes. Una previsión es una referencia para comparar con el resultado real, que puede ser inferior o incluso negativo."}
      ]}/>
    </section>
    <Closing/>
  </>
}
