import type { MetadataRoute } from "next"
import { baseUrl } from "@/lib/seo"
import { properties } from "@/data/properties"
import { navigation,company,legal } from "@/content/nav"
export default function sitemap():MetadataRoute.Sitemap{
  return [...navigation,...company,...legal,...properties.map(p=>({href:"/oportunidades/"+p.slug}))].map(({href})=>({url:new URL("/VitolaRooms/v4"+href,baseUrl).href}))
}

export const dynamic = "force-static"
