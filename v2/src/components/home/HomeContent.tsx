import Image from "@/components/ui/PagesImage"
import { ChartNoAxesCombined, FileCheck2, HandCoins, KeyRound, Layers, MapPinned, ShieldCheck } from "lucide-react"
import { ButtonLink, Closing, Eyebrow, SectionHead, TextLink } from "@/components/ui/Elements"
import { Counter, Reveal } from "@/components/ui/Motion"
import PropertyCard from "@/components/opportunities/PropertyCard"
import Compare from "@/components/opportunities/Compare"
import { Accordion } from "@/components/ui/Accordion"
import { faq } from "@/data/faq"
import { properties, detailPath } from "@/data/properties"
import { simulate } from "@/lib/economics"
import { money,pct,two } from "@/lib/format"

const processSteps=[
  {icon:MapPinned,title:"Seleccionamos la vivienda",description:"Estudiamos la demanda del barrio, el precio de compra y el potencial de la distribución."},
  {icon:Layers,title:"Eliges tu participación",description:"Revisas las cifras, el plazo y los riesgos del proyecto y decides qué parte quieres aportar."},
  {icon:KeyRound,title:"Transformamos y alquilamos",description:"Adaptamos los espacios, equipamos cada habitación y gestionamos los contratos y el mantenimiento."},
  {icon:HandCoins,title:"Recibes tu parte del beneficio",description:"Si el mes genera beneficio distribuible, recibes tu parte proporcional y el detalle de la operación."}
]

const p=properties[0]
const amount=10000
const example=simulate(p,amount)
export default function HomeContent(){
  return <>
    <section id="modelo" className="home-facts">
      <dl className="wrap">
        <div><dt>Inversión desde</dt><dd><Counter value={Math.min(...properties.map(p=>p.minimum))} type="money"/></dd></div>
        <div><dt>Reparto de beneficios</dt><dd>Mensual</dd></div>
        <div><dt>Viviendas seleccionadas</dt><dd><Counter value={properties.length}/> <small>en {new Set(properties.map(p=>p.city)).size} ciudades</small></dd></div>
      </dl>
    </section>
    <section className="wrap section-pad home-process">
      <div className="process-intro">
        <Eyebrow>Cómo funciona</Eyebrow>
        <h2>De la vivienda<br/> al <em>ingreso mensual</em></h2>
        <p>Tu inversión está vinculada a una vivienda concreta. Nosotros nos ocupamos de prepararla para vivir y de gestionar el día a día.</p>
        <TextLink href="/como-funciona">Conocer el proceso</TextLink>
      </div>
      <ol className="process-list">
        {processSteps.map(({icon:Icon,title,description},i)=><li key={title}>
          <Reveal className="process-row"><span>{two(i+1)}</span>
            <div><h3>{title}</h3><p>{description}</p></div><Icon/>
          </Reveal>
        </li>)}
      </ol>
    </section>
    <section className="featured">
      <div className="wrap section-pad">
        <SectionHead label="Inmuebles seleccionados" title={<>Oportunidades <em>destacadas</em></>}>
          <ButtonLink href="/oportunidades" variant="outline">Ver todas</ButtonLink>
        </SectionHead>
        <div className="property-grid">
          {properties.slice(0,3).map((property,i)=><Reveal key={property.slug} delay={i*.08}><PropertyCard property={property}/></Reveal>)}
        </div>
        <p className="fine-print mt-7">Proyectos ilustrativos. Las cifras de ingresos se refieren a la vivienda completa y las rentabilidades son estimaciones anuales sin garantía.</p>
      </div>
    </section>
    <section className="wrap home-change section-pad">
      <div className="change-image">
        <Compare property={p}/>
        <div><span>Chamberí Central · Madrid</span><span>Desliza para comparar</span></div>
      </div>
      <div>
        <Eyebrow>Gestión integral</Eyebrow>
        <h2>Una nueva <em>distribución</em>, otra forma de vivir</h2>
        <p>En Chamberí, un despacho y un comedor en desuso se convierten en dos dormitorios. El salón conserva los balcones y la luz de la tarde para disfrute de todos.</p>
        <p>Desde el plano y el interiorismo hasta la búsqueda de residentes, el cobro y el mantenimiento, coordinamos cada etapa de la vivienda.</p>
        <div className="flex flex-wrap gap-x-7 gap-y-3"><TextLink href="/gestion-integral">Ver la gestión</TextLink><TextLink href={detailPath(p)+"#plano"}>Explorar plano 3D</TextLink></div>
      </div>
    </section>
    <section className="home-example">
      <div className="wrap section-pad">
        <div>
          <Eyebrow>Rentabilidad y transparencia</Eyebrow>
          <h2>Del alquiler a <em>tu cuenta</em></h2>
          <p>Descontamos de las rentas cobradas los gastos de la vivienda, la gestión y la reserva para imprevistos. El resultado se distribuye según la participación de cada inversor.</p>
          <ButtonLink href="/rentabilidad" variant="dark">Simular mi inversión</ButtonLink>
        </div>
        <Reveal className="example-paper">
          <div className="example-caption"><ChartNoAxesCombined/><span>Escenario base · Chamberí Central</span></div>
          <dl>
            <div><dt>Tu inversión</dt><dd>{money(amount)}</dd></div>
            <div><dt>Beneficio mensual de la vivienda</dt><dd>{money(example.monthly)}</dd></div>
            <div><dt>Rentabilidad anual estimada</dt><dd>{pct(example.rate)}</dd></div>
            <div><dt>Tu parte estimada al mes</dt><dd>{money(example.monthlyShare,true)}</dd></div>
          </dl>
          <p>Simulación antes de impuestos personales. Los ingresos pueden variar y existe riesgo de pérdida del capital.</p>
        </Reveal>
      </div>
    </section>
    <section className="wrap section-pad home-trust">
      <div>
        <Eyebrow>Área de inversor</Eyebrow>
        <h2>Cada decisión,<br/> <em>con información</em></h2>
        <div className="trust-line"><FileCheck2/><div><h3>Documentos por vivienda</h3><p>Consulta los informes y revisa los cobros, gastos y repartos de cada mes.</p></div></div>
        <div className="trust-line"><ShieldCheck/><div><h3>Seguimiento de tu cartera</h3><p>Comprueba la ocupación de tus propiedades y compara los resultados mes a mes.</p></div></div>
        <ButtonLink href="/acceso-inversor" variant="outline">Explorar el área de inversor</ButtonLink>
      </div>
      <div className="trust-image"><Image fill quality={88} sizes="(max-width:900px) 90vw, 44vw" src="/images/properties/chamberi-central/estudio.webp" alt="Zona de trabajo junto al balcón en Chamberí Central"/></div>
    </section>
    <section className="wrap home-faq">
      <div><Eyebrow>Preguntas frecuentes</Eyebrow><h2>Antes de <em>invertir</em></h2><TextLink href="/faq">Ver todas las preguntas</TextLink></div>
      <Accordion items={[faq[0],faq[1],faq[2],faq[7]]}/>
    </section>
    <Closing title="Conoce las viviendas" text="Compara los proyectos o habla con nuestro equipo para resolver tus dudas." href="/contacto" cta="Hablar con el equipo"/>
  </>
}
