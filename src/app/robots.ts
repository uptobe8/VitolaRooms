import type { MetadataRoute } from "next"
import { baseUrl } from "@/lib/seo"
export default function robots():MetadataRoute.Robots{
  return {rules:{userAgent:"*",allow:"/",disallow:["/VitolaRooms/dashboard/","/VitolaRooms/documentos/"]},sitemap:new URL("/VitolaRooms/sitemap.xml",baseUrl).href}
}

export const dynamic = "force-static"
