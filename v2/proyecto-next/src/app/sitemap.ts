import type { MetadataRoute } from "next"
import { baseUrl } from "@/lib/seo"
import { properties } from "@/data/properties"
import { navigation,company,legal,extra } from "@/content/nav"
export default function sitemap():MetadataRoute.Sitemap{
  return [...navigation,...company,...legal,...extra,...properties.map(p=>({href:"/oportunidades/"+p.slug}))].map(({href})=>({url:new URL(href,baseUrl).href}))
}
