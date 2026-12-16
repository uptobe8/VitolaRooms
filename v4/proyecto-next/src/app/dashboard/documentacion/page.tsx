import Library from "@/components/dashboard/Library"
import { DashIntro } from "@/components/dashboard/Modules"

export const metadata={title:"Documentación"}
export default async function DocumentLibrary({searchParams}:{searchParams:Promise<{inmueble?:string}>}){
  const selected=(await searchParams).inmueble
  return <>
    <DashIntro title="Documentación">Consulta los informes mensuales, las fichas y los riesgos de las viviendas de tu cartera.</DashIntro>
    <Library key={selected} initial={selected}/>
  </>
}
