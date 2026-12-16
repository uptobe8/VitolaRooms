"use client"
import { PageIntro } from "@/components/ui/Elements"
export default function PageError({reset}:{reset:()=>void}){
  return <div className="min-h-[75svh] pb-20"><PageIntro label="Vitola Rooms" title={<>No se ha podido cargar <em>la página</em></>}>Vuelve a intentarlo en unos instantes.</PageIntro>
  <div className="wrap"><button onClick={reset} className="btn primary">Volver a intentar</button></div></div>
}
