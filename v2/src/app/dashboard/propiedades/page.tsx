import { DashIntro, HoldingTile } from "@/components/dashboard/Modules"
import { ButtonLink } from "@/components/ui/Elements"
import { portfolio, reportDate, totalCapital } from "@/data/portfolio"
import { money } from "@/lib/format"

export const metadata={title:"Mis propiedades"}
export default function Holdings(){
  return <>
    <DashIntro title="Mis propiedades" action={<ButtonLink href="/oportunidades" variant="outline">Explorar oportunidades</ButtonLink>}>
      {money(totalCapital)} en {portfolio.length} viviendas en explotación. Datos a {reportDate}.
    </DashIntro>
    <div className="holding-grid">{portfolio.map(h=><HoldingTile key={h.p.slug} holding={h}/>)}</div>
  </>
}
