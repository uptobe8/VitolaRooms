"use client"

import { useState } from "react"
import Image from "@/components/ui/PagesImage"
import { ChevronsLeftRight } from "lucide-react"
import { picture, type Property } from "@/data/properties"

export default function Compare({property:p}:{property:Property}) {
  const [cut,setCut]=useState(40)
  return <div className="compare" role="group" aria-label={"Antes y después de " + p.name}>
    <Image sizes="(max-width:900px) 90vw, 60vw" fill quality={88} src={picture(p)} alt={p.alt}/>
    <div style={{clipPath:`inset(0 ${100-cut}% 0 0)`}} className="compare-before">
      <Image sizes="(max-width:900px) 90vw, 60vw" fill quality={88} src={picture(p,"antes")} alt={"Estado original de " + p.name}/>
    </div>
    <div className="compare-line" style={{left:cut+"%"}}><span><ChevronsLeftRight/></span></div>
    <span className="compare-label left" hidden={cut<22}>Antes</span><span className="compare-label right" hidden={cut>78}>Después</span>
    <input type="range" min="0" max="100" step="1" value={cut} onChange={e=>setCut(Number(e.target.value))} aria-label="Desliza para comparar el antes y el después" aria-valuetext={`${cut} % antes, ${100-cut} % después`}/>
  </div>
}
