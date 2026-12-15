import { PageIntro, ButtonLink } from "@/components/ui/Elements"
export default function NotFound(){
  return <div className="min-h-[75svh] pb-20"><PageIntro label="Error 404" title={<>Página <em>no encontrada</em></>}>La dirección que has abierto no corresponde a una página disponible.</PageIntro>
  <div className="wrap flex flex-wrap gap-4"><ButtonLink href="/">Volver al inicio</ButtonLink><ButtonLink href="/oportunidades" variant="outline">Ver oportunidades</ButtonLink></div></div>
}
