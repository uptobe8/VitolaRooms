import Image from "next/image"
import { ArrowUpRight, LockKeyhole, MoveRight } from "lucide-react"
import { cookies } from "next/headers"
import Link from "next/link"
import { Eyebrow } from "@/components/ui/Elements"
import { dashboardPath,demoCookie } from "@/lib/demo"
import { meta } from "@/lib/seo"

export const metadata={...meta("Acceso inversor","Consulta tu cartera de viviendas, los ingresos por alquiler y la documentación de cada propiedad en el área de inversor.","/acceso-inversor"),robots:{index:false,follow:false}}

export default async function Access({searchParams}:{searchParams:Promise<{volver?:string}>}){
  const back=dashboardPath((await searchParams).volver)
  const active=(await cookies()).get(demoCookie)?.value==="activa"
  return <section className="investor-access wrap">
    <div className="access-image"><Image fill quality={92} priority src="/images/properties/chamberi-central/dormitorio.webp" alt="Dormitorio y zona de trabajo de Chamberí Central" sizes="(max-width:760px) 90vw, 46vw"/></div>
    <div className="access-copy">
      <Eyebrow>Vitola Rooms</Eyebrow>
      <h1>Área de <em>inversor</em></h1>
      <p className="lead">Accede a tu área privada para consultar tus propiedades, rendimientos, documentación y la evolución de tus inversiones.</p>
      <div className="access-demo">
        <h2><LockKeyhole/>Acceso de demostración</h2>
        <p>Explora una cartera ficticia con dos viviendas y un año de movimientos. No necesitas introducir datos personales ni credenciales.</p>
        <form action={"/api/demo?volver="+encodeURIComponent(back)} method="post">
          <button type="submit" className="btn primary">{active?"Volver a mi panel":"Entrar en modo demo"}<MoveRight/></button>
        </form>
      </div>
      <Link href="/contacto?interes=acceso" className="text-link">Solicitar acceso como inversor<ArrowUpRight/></Link>
    </div>
  </section>
}
