import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { baseUrl, description } from "@/lib/seo"
import "./globals.css"

const sans = localFont({src:"../../public/fonts/Manrope.woff2",weight:"200 800",display:"swap",variable:"--font-manrope"})

export const metadata:Metadata = {
  metadataBase:baseUrl, title:{default:"Vitola Rooms · Inversión inmobiliaria por participaciones",template:"%s · Vitola Rooms"},
  description,
  icons:{icon:"/favicon/vitola.svg"},
  applicationName:"Vitola Rooms"
}
export const viewport:Viewport = { themeColor:"#F4F5EF", colorScheme:"light" }

export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){
  return <html lang="es" className={`${sans.variable}`}>
    <body>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <Header/>
      <main id="contenido">{children}</main>
      <Footer/>
    </body>
  </html>
}
