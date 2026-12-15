import HomeContent from "@/components/home/HomeContent"
import Hero from "@/components/home/Hero"
import { properties } from "@/data/properties"
import { meta, description } from "@/lib/seo"

export const metadata={...meta("Inversión inmobiliaria por participaciones",description,"/"),title:{absolute:"Vitola Rooms · Inversión inmobiliaria por participaciones"}}

export default function Home(){
  return <><Hero property={properties[2]}/><HomeContent/></>
}
