import Image from "@/components/ui/PagesImage"
import { Building2, Ruler, FileCheck2 } from "lucide-react"
import { Closing, Eyebrow, TextLink } from "@/components/ui/Elements"
import Editorial from "@/components/ui/Editorial"
import { meta } from "@/lib/seo"

export const metadata=meta("Sobre Vitola Rooms","Conoce nuestra visión de la inversión en viviendas compartidas y los criterios que guían la selección, la transformación y la gestión.","/sobre-vitola-rooms")

const criteria=[
  {icon:Building2,title:"Un barrio para vivir",text:"Valoramos los desplazamientos reales hasta universidades y oficinas, el comercio cotidiano y los servicios que permiten vivir sin depender del coche."},
  {icon:Ruler,title:"Espacio para compartir",text:"Comprobamos si es posible ofrecer intimidad, luz, almacenamiento y zonas comunes proporcionadas al número de residentes."},
  {icon:FileCheck2,title:"Cuentas que se entienden",text:"Separamos el coste de compra, las obras y los gastos recurrentes. Comparamos las previsiones con escenarios de menor ocupación y documentamos los riesgos."}
]
export default function About(){
  return <>
    <Editorial label="Sobre Vitola Rooms" title={<>Invertimos en la forma <em>de habitar</em></>} src="/images/interiors/madrid.webp" alt="Balcones de hierro y fachadas de una calle residencial de Madrid" action={<TextLink href="/como-funciona">Conocer nuestro modelo</TextLink>}>
      En Vitola Rooms transformamos viviendas urbanas para el alquiler por habitaciones. Unimos análisis inmobiliario, diseño funcional y gestión para que puedas participar en una propiedad concreta y seguir su evolución.
    </Editorial>
    <section className="wrap criteria section-pad">
      <Eyebrow>Criterios de selección</Eyebrow>
      <h2>Qué buscamos <em>en una vivienda</em></h2>
      <div>{criteria.map(({icon:Icon,title,text})=><article key={title}><Icon/><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>
    <section className="featured">
      <div className="wrap section-pad about-value">
        <div className="about-image"><Image fill quality={88} src="/images/interiors/detalle.webp" sizes="(max-width:820px) 90vw, 42vw" alt="Textura de la madera y cerámica en una vivienda de Vitola Rooms"/></div>
        <div>
          <Eyebrow>Nuestra forma de gestionar</Eyebrow>
          <h2>Pensar en quien <em>vive allí</em></h2>
          <p>Una habitación necesita algo más que una cama. Importan la luz para trabajar, el espacio para guardar las cosas y poder descansar mientras el resto de la casa sigue en marcha.</p>
          <p>La gestión continúa después de entregar las llaves. Escuchamos a quienes viven en la casa, resolvemos incidencias y registramos los costes. El inversor puede comprobar qué ha pasado en la vivienda y cómo afecta a su parte del resultado.</p>
          <TextLink href="/gestion-integral">Ver nuestra gestión integral</TextLink>
        </div>
      </div>
    </section>
    <Closing title="Hablemos de tu inversión" text="Cuéntanos qué estás buscando y qué necesitas entender antes de elegir una vivienda." href="/contacto" cta="Contactar con Vitola"/>
  </>
}
