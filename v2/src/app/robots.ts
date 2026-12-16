import type { MetadataRoute } from "next"
import { baseUrl } from "@/lib/seo"
export default function robots():MetadataRoute.Robots{
  return {rules:{userAgent:"*",allow:"/",disallow:["/VitolaRooms/v4/dashboard/","/VitolaRooms/v4/documentos/"]},sitemap:new URL("/VitolaRooms/v4/sitemap.xml",baseUrl).href}
}

export const dynamic = "force-static"
