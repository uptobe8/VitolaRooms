import Link from "next/link"

export function SymbolMark({className=""}:{className?:string}) {
  return <svg className={className} viewBox="0 0 46 40" fill="currentColor" aria-hidden="true">
    <path d="M0 3h9.2L22 30.3l-4.4 9.2zM13 3h8.8l6.5 13.6-4.5 9.6zM36.8 0H46L27.4 39.5h-9.2z"/>
  </svg>
}

export function Brand({onClick}:{onClick?:()=>void}) {
  return <Link className="brand" href="/" aria-label="Vitola Rooms, inicio" onClick={onClick}>
    <SymbolMark/><span>Vitola <b>Rooms</b></span>
  </Link>
}
