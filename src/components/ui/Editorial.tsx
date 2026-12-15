import type {ReactNode} from "react"
import Image from "@/components/ui/PagesImage"
import { Eyebrow } from "./Elements"

export default function Editorial({label,title,children,src,alt,action}:{label:string,title:ReactNode,children:ReactNode,src:string,alt:string,action?:ReactNode}){
  return <section className="editorial wrap">
    <div><Eyebrow>{label}</Eyebrow><h1>{title}</h1><p className="lead">{children}</p>{action}</div>
    <div className="editorial-photo"><Image priority src={src} alt={alt} fill quality={92} sizes="(max-width:820px) 90vw, 41vw"/></div>
  </section>
}
