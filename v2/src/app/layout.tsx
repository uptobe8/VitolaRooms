import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { baseUrl, description } from "@/lib/seo"
import "./globals.css"

const sans = localFont({src:"../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",weight:"100 1000",display:"swap",variable:"--font-dm"})
const serif = localFont({src:"../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",weight:"400",style:"italic",display:"swap",variable:"--font-instrument"})

export const metadata:Metadata = {
  metadataBase:baseUrl, title:{default:"Vitola Rooms · Inversión inmobiliaria por participaciones",template:"%s · Vitola Rooms"},
  description,
  icons:{icon:"/VitolaRooms/v4/favicon/vitola.svg"},
  applicationName:"Vitola Rooms"
}
export const viewport:Viewport = { themeColor:"#0B1714", colorScheme:"dark" }

export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){
  return <html lang="es" className={`${sans.variable} ${serif.variable}`}>
    <body>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <Header/>
      <main id="contenido">{children}</main>
      <Footer/>
    </body>
  </html>
}
