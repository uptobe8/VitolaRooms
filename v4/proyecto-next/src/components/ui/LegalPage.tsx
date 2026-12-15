import Link from "next/link"
import { legal } from "@/content/nav"
import { PageIntro, TextLink } from "./Elements"

export default function LegalPage({index,sections}:{index:number,sections:[string,string][]}){
  const words=legal[index].label.split(" ")
  const last=words.pop()
  const privacy=index===1||index===2
  return <>
    <PageIntro label="Información legal" title={<>{words.join(" ")} <em>{last}</em></>}>Actualizado el 15 de diciembre de 2026</PageIntro>
    <div className="wrap grid items-start gap-12 border-t border-line pt-12 pb-28 md:grid-cols-[1fr_2.4fr]">
      <nav className="flex flex-col gap-5 md:sticky md:top-32" aria-label="Otros documentos legales">
        {legal.map(({label,href},i)=><Link className={index===i?"text-lime":"text-muted hover:text-paper"} key={href} href={href} aria-current={index===i?"page":undefined}>{label}</Link>)}
      </nav>
      <article className="max-w-3xl">
        {sections.map(([title,text],i)=><section key={title} className="mb-10">
          <h2 className="mb-4 text-2xl md:text-3xl"><span className="mr-4 text-sm text-lime">0{i+1}</span>{title}</h2>
          <p className="text-muted leading-7">{text}</p>
          {i===0&&index<2&&<address className="mt-4 not-italic">{[process.env.VITOLA_LEGAL_NAME,process.env.VITOLA_TAX_ID,process.env.VITOLA_ADDRESS,process.env.VITOLA_REGISTRY,process.env.VITOLA_EMAIL].filter(Boolean).map(s=><div key={s}>{s}</div>)}</address>}
        </section>)}
        {index===1&&<p className="mb-6">Puedes presentar una reclamación ante la <a className="underline" href="https://www.aepd.es/">Agencia Española de Protección de Datos</a>.</p>}
        <TextLink href={privacy?"/contacto?interes=privacidad":"/contacto"}>{privacy?"Contactar sobre privacidad":"Consultar al equipo"}</TextLink>
      </article>
    </div>
  </>
}
