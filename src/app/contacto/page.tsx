import Image from "next/image"
import { meta } from "@/lib/seo"
import ContactForm from "@/components/forms/ContactForm"
import { findProperty } from "@/data/properties"
import { interests, type Interest } from "@/lib/contact"
import { Eyebrow, TextLink } from "@/components/ui/Elements"

export const metadata=meta("Contacto","Habla con el equipo de Vitola Rooms sobre el modelo de inversión, una propiedad, la gestión y el área de inversor.","/contacto")

export default async function Contact({searchParams}:{searchParams:Promise<{inmueble?:string,interes?:string}>}){
  const {inmueble,interes}=await searchParams
  const p=findProperty(inmueble||"")
  const initial:Interest=p?"inmueble":interes&&Object.hasOwn(interests,interes)?interes as Interest:"inversion"
  return <section className="wrap contact-page">
    <div className="contact-intro">
      <Eyebrow>Contacto</Eyebrow>
      <h1>Hablemos <em>{p?"de "+p.name:"de tu inversión"}</em></h1>
      <p className="lead">Cuéntanos qué te gustaría saber {p?"del proyecto, sus plazos o sus previsiones":"sobre el modelo, las viviendas o el área de inversor"}. La consulta no supone ningún compromiso de inversión.</p>
      <TextLink href="/faq">Consultar preguntas frecuentes</TextLink>
      <div className="contact-photo"><Image src="/images/interiors/detalle.webp" alt="Detalle de interiorismo de Vitola Rooms" fill sizes="45vw" quality={88}/></div>
    </div>
    <div className="contact-panel"><ContactForm home={p?.slug||""} initial={initial} key={p?.slug||initial}/></div>
  </section>
}
