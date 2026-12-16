import type { Metadata } from "next"
import InvestorShell from "@/components/dashboard/InvestorShell"
import { cookies,headers } from "next/headers"
import { redirect } from "next/navigation"
import { demoCookie,dashboardPath } from "@/lib/demo"

export const metadata:Metadata={title:{default:"Área de inversor · Vitola Rooms",template:"%s · Área de inversor · Vitola Rooms"},robots:{index:false,follow:false}}
export default async function DashboardLayout({children}:{children:React.ReactNode}){
  if((await cookies()).get(demoCookie)?.value!=="activa")redirect("/acceso-inversor?volver="+encodeURIComponent(dashboardPath((await headers()).get("x-vitola-path"))))
  return <InvestorShell>{children}</InvestorShell>
}
