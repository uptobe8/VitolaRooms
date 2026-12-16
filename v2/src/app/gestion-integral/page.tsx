import Management from "@/components/home/Management"
import Editorial from "@/components/ui/Editorial"
import { ButtonLink, Closing, Eyebrow, TextLink } from "@/components/ui/Elements"
import Compare from "@/components/opportunities/Compare"
import { properties,detailPath } from "@/data/properties"
import { meta } from "@/lib/seo"

export const metadata=meta("Gestión integral","Del análisis de demanda al diseño, el alquiler y el mantenimiento. Conoce cómo transformamos y gestionamos cada vivienda por habitaciones.","/gestion-integral")

export default function Services(){
  const p=properties[1]
  return <>
    <Editorial label="Gestión integral" title={<>Nos ocupamos de <em>cada estancia</em></>} src="/images/interiors/diseno.webp" alt="Interiorista preparando el salón de una vivienda" action={<ButtonLink href="#servicios" variant="outline" icon="right">Conocer los servicios</ButtonLink>}>
      Elegir el inmueble, diseñar sus espacios y cuidar la convivencia forman parte del mismo trabajo. Lo coordinamos desde la primera visita hasta el cierre de cada mes.
    </Editorial>
    <Management/>
    <section className="featured">
      <div className="wrap section-pad listed-change">
        <div><Eyebrow>El proyecto de Ruzafa</Eyebrow><h2>Conservar el carácter, <em>mejorar el uso</em></h2>
          <p>En Valencia, las vigas se restauran y el antiguo pasillo de servicio se aprovecha para reunir la cocina y el comedor. El salón, con su ventanal en arco, queda abierto a los cinco residentes.</p>
          <TextLink href={detailPath(p)}>Conocer Ruzafa</TextLink>
        </div><Compare property={p}/>
      </div>
    </section>
    <Closing title="¿Quieres conocer la operativa?" text="Te explicamos cómo se organiza el mantenimiento, qué costes se prevén y cómo se reflejan en los informes." href="/contacto?interes=gestion" cta="Consultar al equipo"/>
  </>
}
