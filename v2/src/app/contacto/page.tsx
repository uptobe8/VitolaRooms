import {Suspense} from "react"
import Content from "./Content"
import {meta} from "@/lib/seo"
export const metadata=meta("Contacto","Habla con el equipo de Vitola Rooms sobre el modelo de inversión, una propiedad, la gestión y el área de inversor.","/contacto")
export default function Page(){return <Suspense><Content/></Suspense>}
