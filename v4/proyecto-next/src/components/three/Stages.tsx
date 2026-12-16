export const stages=["Vivienda original","Análisis y diseño","Redistribución","Transformación","Resultado final"]
export function StageSelector({stage,choose}:{stage:number,choose:(n:number)=>void}){
  return <div className="build-steps" aria-label="Etapas de transformación" role="group">
    {stages.map((s,i)=><button type="button" key={s} onClick={()=>choose(i)} aria-pressed={i===stage} title={i===3?"Transformación y home staging":s}><i/>{s}</button>)}
  </div>
}
