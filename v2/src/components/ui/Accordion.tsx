import { Plus } from "lucide-react"
import type { Question } from "@/data/faq"

export function Accordion({items,group="preguntas",firstOpen=false}:{items:Pick<Question,"question"|"answer">[],group?:string,firstOpen?:boolean}){
  return <div className="accordion">
    {items.map(({question,answer},i)=><details key={question} name={group} open={i===0&&firstOpen}>
      <summary>{question}<Plus/></summary><p>{answer}</p>
    </details>)}
  </div>
}
