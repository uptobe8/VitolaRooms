import { z } from "zod"
import { findProperty } from "@/data/properties"

export const ranges=[
  "Menos de 10.000 €",
  "10.000 € – 25.000 €",
  "25.000 € – 50.000 €",
  "50.000 € – 100.000 €",
  "Más de 100.000 €",
  "Sin definir"
] as const
export const interests={
  inversion:"Inversión por participaciones",
  inmueble:"Una vivienda concreta",
  gestion:"Gestión integral",
  acceso:"Acceso al área de inversor",
  privacidad:"Protección de datos",
  otra:"Otra consulta"
} as const
export type Interest=keyof typeof interests

const person=z.string().trim().min(1,"Completa este campo.").max(90,"Máximo 90 caracteres.").regex(/\p{L}/u,"Indica un nombre válido.")
export const contactSchema=z.object({
  nombre:person,
  apellidos:person,
  email:z.string().trim().toLowerCase().max(254).pipe(z.email("Revisa el formato del correo electrónico.")),
  telefono:z.string().trim().max(32).refine(v=>!v||(/^\+?[0-9\s.()-]+$/.test(v)&&/^\d{7,15}$/.test(v.replace(/\D/g,""))),"Escribe un teléfono con entre 7 y 15 dígitos."),
  rango:z.enum(ranges,{error:"Elige un rango de inversión."}),
  interes:z.enum(Object.keys(interests) as [Interest,...Interest[]],{error:"Elige el motivo de la consulta."}),
  inmueble:z.string().max(80).refine(v=>v===""||!!findProperty(v),"Selecciona una vivienda del catálogo."),
  mensaje:z.string().trim().min(5,"Cuéntanos un poco más sobre tu consulta.").max(2000,"Máximo 2.000 caracteres."),
  consentimiento:z.literal(true,{error:"Lee y acepta la política de privacidad para continuar."}),
  website:z.literal("").optional()
}).strict().superRefine((data,ctx)=>{
  if(data.interes==="inmueble"&&!data.inmueble)ctx.addIssue({code:"custom",path:["inmueble"],message:"Indica la vivienda que te interesa."})
})
export type Contact=z.infer<typeof contactSchema>
export type FieldErrors=Partial<Record<keyof Contact,string[]>>
export const privacyVersion="2026-12-15"
