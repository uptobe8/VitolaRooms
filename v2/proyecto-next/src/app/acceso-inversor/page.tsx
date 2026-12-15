import Image from "next/image"
import { ArrowUpRight, LockKeyhole, MoveRight } from "lucide-react"
import { cookies } from "next/headers"
import Link from "next/link"
import { Eyebrow } from "@/components/ui/Elements"
import { dashboardPath,demoCookie } from "@/lib/demo"
import { meta } from "@/lib/seo"

export const metadata={...meta("Acceso inversor","Explora las funciones del área de inversor con una cartera de demostración.","/acceso-inversor"),robots:{index:false,follow:false}}

export default async function Access({searchParams}:{searchParams:Promise<{volver?:string}>}){
  const back=dashboardPath((await searchParams).volver)
  const active=(await cookies()).get(demoCookie)?.value==="activa"
  return <section className="investor-access wrap">
    <div className="access-image"><Image fill quality={92} priority src="/images/properties/chamberi-central/dormitorio.webp" alt="Dormitorio y zona de trabajo de Chamberí Central" sizes="(max-width:760px) 90vw, 46vw"/></div>
    <div className="access-copy">
      <Eyebrow>Vitola Rooms</Eyebrow>
      <h1>Área de <em>inversor</em></h1>
      <p className="lead">Consulta una demostración de las propiedades, los rendimientos y los documentos. El acceso a cuentas reales está cerrado.</p>
      <div className="access-demo">
        <h2><LockKeyhole/>Acceso de demostración</h2>
        <p>Explora una cartera ficticia con dos viviendas y un año de movimientos. No necesitas introducir datos personales ni credenciales.</p>
        {process.env.NEXT_PUBLIC_OFFLINE?<p>La demostración del panel requiere la versión con servidor.</p>:<form action={"/api/demo?volver="+encodeURIComponent(back)} method="post">
          <button type="submit" className="btn primary">{active?"Volver a mi panel":"Entrar en modo demo"}<MoveRight/></button>
        </form>}
      </div>
      <Link href="/registro" className="text-link">Consultar el registro de inversores<ArrowUpRight/></Link>
    </div>
  </section>
}
