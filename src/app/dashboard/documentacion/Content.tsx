"use client"
import {useSearchParams} from "next/navigation"
import Library from "@/components/dashboard/Library"
import { DashIntro } from "@/components/dashboard/Modules"

export default function DocumentLibrary(){
  const selected=useSearchParams().get("inmueble")||undefined
  return <>
    <DashIntro title="Documentación">Consulta los informes mensuales, las fichas y los riesgos de las viviendas de tu cartera.</DashIntro>
    <Library key={selected} initial={selected}/>
  </>
}
