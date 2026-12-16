import Link from "next/link"

export function SymbolMark({className=""}:{className?:string}) {
  return <svg className={className} viewBox="0 0 60 46" aria-hidden="true">
    <path d="M0 1h16l21 44H21z" fill="#548419"/><path d="M18 39h16l3 6H21z" fill="#97c936"/>
    <path d="M43 1h17L39 42l-8-17z" fill="#10231C"/>
  </svg>
}
export function Brand({onClick}:{onClick?:()=>void}) {
  return <Link className="brand" href="/" aria-label="Vitola Rooms, inicio" onClick={onClick}><SymbolMark/><span>Vitola <b>Rooms</b></span></Link>
}
