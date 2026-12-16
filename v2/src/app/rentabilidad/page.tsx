import {Suspense} from "react"
import Content from "./Content"
import {meta} from "@/lib/seo"
export const metadata=meta("Rentabilidad y simulador de inversión","Calcula una estimación del reparto mensual según la vivienda, tu aportación y la ocupación. Revisa costes y compara tres escenarios de alquiler.","/rentabilidad")
export default function Page(){return <Suspense><Content/></Suspense>}
