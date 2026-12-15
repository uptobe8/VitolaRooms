import Simulator from "@/components/opportunities/Simulator"
import {PageIntro} from "@/components/ui/Elements"
import {meta} from "@/lib/seo"
export const metadata=meta("Simulador de inversión","Calcula tu reparto estimado en tres escenarios ilustrativos.","/simulador")
export default async function Calculator({searchParams}:{searchParams:Promise<{inmueble?:string}>}){
  const initial=(await searchParams).inmueble
  return <div className="pb-24"><PageIntro label="Proyección económica" title={<>Simulador de <em>inversión</em></>}>Los proyectos y los importes son ilustrativos. Las previsiones excluyen impuestos personales y no garantizan resultados.</PageIntro>
  <Simulator initial={initial} key={initial}/></div>
}
