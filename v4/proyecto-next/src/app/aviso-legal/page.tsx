import LegalPage from "@/components/ui/LegalPage"
import { meta } from "@/lib/seo"
export const metadata=meta("Aviso legal","Información sobre el sitio web de Vitola Rooms, sus contenidos y condiciones de uso.","/aviso-legal")
export default function Page(){
  return <LegalPage index={0} sections={[
  [
    "Objeto y contacto",
    "Vitola Rooms presenta un modelo de inversión inmobiliaria por participaciones y gestión de viviendas. Puedes dirigirte al equipo responsable del sitio mediante el formulario de contacto."
  ],
  [
    "Alcance de la información",
    "Los inmuebles, imágenes, participaciones y resultados se muestran con fines ilustrativos. Las visualizaciones representan posibles intervenciones. Las fichas y los planos carecen de valor contractual o técnico."
  ],
  [
    "Uso del sitio",
    "Puedes consultar y descargar los materiales para tu análisis personal. Respeta los derechos sobre la marca, el diseño, los textos y las imágenes. Para reproducirlos con fines comerciales solicita autorización a sus titulares."
  ],
  [
    "Disponibilidad y enlaces",
    "Las previsiones dependen de supuestos que pueden variar. Los enlaces a organismos externos permiten ampliar la información. Sus responsables determinan las condiciones de sus sitios."
  ],
  [
    "Normativa y derechos",
    "Se aplica la legislación española en la medida que corresponda, con pleno respeto a las garantías imperativas y al fuero que la ley reconozca a las personas consumidoras."
  ]
]}/>
}
