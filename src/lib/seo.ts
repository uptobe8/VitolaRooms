import type { Metadata } from "next"

export const baseUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://uptobe8.github.io/VitolaRooms/")
export const description = "Descubre la inversión inmobiliaria por participaciones. Transformamos y gestionamos viviendas para el alquiler por habitaciones con reparto mensual de beneficios."

export function meta(title: string, description: string, path: string, image = "/images/og/vitola.jpg"): Metadata {
  return {
    title,
    description,
    alternates: { canonical: "/VitolaRooms"+path },
    openGraph: {
      title: title + " · Vitola Rooms",
      description,
      siteName: "Vitola Rooms",
      url: "/VitolaRooms"+path,
      locale: "es_ES", type: "website", images: [{ url: "/VitolaRooms"+image, alt: "Vitola Rooms · " + title }]
    },
    twitter: { card: "summary_large_image", title, description, images: ["/VitolaRooms"+image] },
  }
}
