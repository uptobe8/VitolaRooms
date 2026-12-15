import { PageIntro, ButtonLink } from "@/components/ui/Elements"
import {meta} from "@/lib/seo"
export const metadata=meta("Registro de inversores","Consulta la disponibilidad del registro de inversores y solicita información.","/registro")
export default function Register(){
  return <div className="min-h-[74svh] pb-20">
    <PageIntro label="Registro de inversores" title={<>Crear una <em>cuenta</em></>}>El alta de cuentas está cerrada. Puedes solicitar información sobre el acceso o explorar una cartera ficticia sin aportar documentos, contraseñas ni datos bancarios.</PageIntro>
    <div className="wrap flex flex-wrap gap-4"><ButtonLink href="/contacto?interes=acceso">Consultar disponibilidad</ButtonLink><ButtonLink href="/acceso-inversor" variant="outline">Ver la demostración</ButtonLink></div>
  </div>
}
