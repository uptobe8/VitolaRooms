import type { Metadata } from "next"
import InvestorShell from "@/components/dashboard/InvestorShell"

export const metadata:Metadata={title:{default:"Área de inversor · Vitola Rooms",template:"%s · Área de inversor · Vitola Rooms"},robots:{index:false,follow:false}}
export default function DashboardLayout({children}:{children:React.ReactNode}){
  return <InvestorShell>{children}</InvestorShell>
}
