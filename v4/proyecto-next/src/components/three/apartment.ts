import type { Property } from "@/data/properties"

export type Block = {
  x:number
  z:number
  w:number
  d:number
  h:number
  base:number
  color:string
  room:number
  disk:boolean
  kind?:"wall"|"oak"|"fabric"|"leaf"|"glass"|"floor"|"stone"|"fit"|"frame"
}
export type Plan = {
  width:number
  depth:number
  parts:Block[]
  labels:{room:number,x:number,z:number}[]
}

const palette={
  wall:"#edece0",plinth:"#d0bfa6",floor:"#bd986e",oak:"#936a47",walnut:"#583c2e",
  linen:"#ebdfce",pillow:"#faf5ed",stone:"#c6baaa",dark:"#323e35",sink:"#bcc7c5",green:"#546643",
  white:"#f4f5ef",grey:"#898c80",glass:"#aecbcc",sage:"#77846c",brass:"#b99a61",
}
const throws=["#66755b","#ad674d","#927b65","#686e61","#9b6343","#788470"]

export function apartment(p:Property):Plan {
  const bedDepth=3.9, hall=1.3, depth=bedDepth*2+hall, width=p.size/depth
  const parts:Block[]=[], labels:Plan["labels"]=[]
  let room=0
  let phase:"frame"|"wall"|"fit"="frame"
  const box=(x:number,z:number,w:number,d:number,h:number,color:string,base=0,disk=false)=>{
    const kind:Block["kind"]=color===palette.floor?"floor":color===palette.glass?"glass":color===palette.green?"leaf":
      phase==="wall"?"wall":phase==="frame"?"frame":color===palette.oak||color===palette.walnut?"oak":
      [palette.linen,palette.pillow,palette.sage,...throws].includes(color)?"fabric":color===palette.stone?"stone":"fit"
    parts.push({x,z,w,d,h,color,base,room,disk,kind})
  }
  const c=palette
  box(0,0,width,depth,.44,c.plinth,-.46)
  box(.01,.01,width-.02,depth-.02,.12,c.floor,-.13)
  box(0,0,.13,bedDepth+.12,1.15,c.wall)
  box(0,depth-bedDepth-.12,.13,bedDepth+.12,1.15,c.wall)
  box(width-.13,0,.13,depth,1.15,c.wall)
  for(const side of [0,1]){
    let start=.04
    const put=(x:number,z:number,w:number,d:number,h:number,color:string,base=0,disk=false)=>
      box(x,side===0?z:depth-z-d,w,d,h,color,base,disk)
    const partition=(x:number,w:number)=>{
      phase="wall"
      put(x,bedDepth-.065,w-1.05,.13,.96,c.wall)
      put(x+w-.16,bedDepth-.065,.16,.13,.96,c.wall)
      put(x+w-.065,0,.13,bedDepth,.96,c.wall)
      phase="fit"
      put(x+w-1.04,bedDepth-.095,.87,.19,.015,c.walnut)
    }
    const windowWall=(x:number,w:number)=>{
      phase="frame"
      const opening=w*.55
      put(x,0,w,.14,.29,c.wall)
      put(x,0,(w-opening)/2,.14,.86,c.wall,.29)
      put(x+(w+opening)/2,0,(w-opening)/2,.14,.86,c.wall,.29)
      put(x+(w-opening)/2,.03,opening,.07,.07,c.dark,.31)
      put(x+w/2-.022,.04,.044,.055,.7,c.dark,.34)
      put(x+(w-opening)/2,.03,opening,.07,.05,c.dark,1.01)
      put(x+(w-opening)/2,.05,opening,.025,.66,c.glass,.35)
      phase="fit"
      for(const edge of [x+(w-opening)/2,x+(w+opening)/2]){
        for(let k=0;k<6;k++)put(edge-.13+k*.043,.15+(k%2)*.03,.068,.07,1.08,c.linen,.02,true)
      }
    }
    p.roomSizes.forEach((size,i)=>{
      if(i%2!==side)return
      const w=size/bedDepth,x=start
      room=i+1
      labels.push({room,x:x+w*.55,z:side===0?2.16:depth-2.16})
      put(x+.04,.05,w-.08,bedDepth-.08,.025,c.floor,-.005)
      for(let j=0;j<14;j++)put(x+.08,.28+j*.253,w-.16,.008,.003,"#aa815c",.021)
      windowWall(x,w)
      partition(x,w)
      for(let n=0;n<11;n++)put(x+.14,1.16+n*.15,.09,.04,.86,c.walnut,.03)
      put(x+.28,.2,.34,.34,.36,c.stone,.02,true)
      for(let n=0;n<6;n++)put(x+.28+.12*Math.cos(n),.2+.12*Math.sin(n),.3,.24,.31+.03*n,c.green,.3+n*.035,true)
      put(x+.24,1.01,2.29,1.95,.017,c.stone,.03)
      put(x+.18,1.23,1.99,1.48,.24,c.walnut,.065)
      put(x+.18,1.24,2.02,1.46,.17,c.linen,.305)
      put(x+.09,1.14,.11,1.65,.85,c.oak,.03)
      for(const delta of [0,.69])put(x+.28,1.31+delta,.37,.61,.112,c.pillow,.475)
      put(x+.75,1.235,1.45,1.47,.07,c.white,.475)
      put(x+1.6,1.208,.46,1.53,.042,throws[i%throws.length],.545)
      put(x+.2,.65,.41,.42,.45,c.walnut,.025)
      put(x+.29,.74,.23,.23,.24,c.brass,.475,true)
      put(x+.28,.73,.25,.25,.16,c.pillow,.68,true)
      put(x+w-1.56,.23,1.36,.52,.09,c.oak,.71)
      for(const dx of [-1.52,-.32])put(x+w+dx,.28,.08,.42,.69,c.dark,.02)
      put(x+w-1.16,.33,.44,.29,.035,c.grey,.8)
      put(x+w-1.16,.78,.45,.44,.45,throws[i%throws.length],.03)
      put(x+w-1.16,1.16,.45,.07,.35,throws[i%throws.length],.48)
      put(x+.12,3.2,Math.min(w-1.24,1.72),.55,1.27,c.oak,.03)
      for(const dx of [.87,.96])put(x+dx,3.17,.024,.044,.23,c.brass,.54)
      put(x+.12,3.19,Math.min(w-1.24,1.72),.57,.04,c.walnut,1.3)
      start+=w
    })
    room=0
    const northBaths=p.roomSizes.length%2===1?0:1
    const count=side===0?northBaths:p.baths-northBaths
    for(let i=0;i<count;i++){
      const w=1.48,x=start
      put(x,.02,w,bedDepth-.05,.045,c.stone,-.01)
      partition(x,w)
      put(x,0,w,.14,1.14,c.wall)
      put(x+.09,.15,w-.18,.98,.08,c.white,.05)
      put(x+.2,.19,.04,.04,1.06,c.dark,.06,true)
      put(x+.17,.16,.12,.32,.045,c.brass,1.1)
      put(x+.09,1.13,.77,.04,.91,c.glass,.13)
      put(x+.11,1.73,.63,.47,.39,c.white,.05,true)
      put(x+.1,1.72,.22,.5,.7,c.white,.05)
      put(x+.12,2.48,.42,.72,.72,c.walnut,.05)
      put(x+.1,2.46,.46,.76,.05,c.white,.77)
      put(x+.14,2.54,.38,.6,.04,c.sink,.82,true)
      start+=w
    }
    const length=width-start
    windowWall(start,length)
    const cx=start+length/2
    if(side===0){
      put(width-.78,.2,.6,3.43,.88,c.oak)
      put(width-.8,.2,.64,3.43,.06,c.stone,.88)
      put(width-.734,.58,.5,.59,.025,c.sink,.94)
      put(width-.734,2,.5,.59,.025,c.dark,.94)
      for(const ring of [2.05,2.32])for(const x of [width-.69,width-.46])put(x,ring,.18,.18,.018,c.grey,.97,true)
      for(let k=0;k<6;k++)put(width-.79,.27+k*.55,.025,.49,.79,c.walnut,.05)
      put(cx-.89,1.24,1,1.86,.07,c.walnut,.76)
      put(cx-.72,1.5,.65,1.28,.76,c.oak)
      for(const dx of [-1.18,.025])for(const dz of [1.32,2.01,2.7]){
        put(cx+dx,dz,.36,.4,.45,c.dark,.02)
        put(cx+dx+(dx>0?.305:0),dz,.055,.4,.37,c.dark,.46)
      }
      put(cx-.51,2.1,.23,.23,.23,c.sage,.86,true)
    }else{
      put(cx-1.18,.78,2.38,2.68,.04,c.linen)
      put(cx-1.38,.67,.95,2.83,.4,c.pillow,.06)
      put(cx-1.38,.65,.21,2.86,.83,c.linen,.06)
      put(cx-1.16,.68,1.35,.8,.42,c.pillow,.07)
      put(cx-1.38,3.26,.98,.22,.63,c.linen,.07)
      for(const z of [1.6,2.45])put(cx-1.16,z,.29,.53,.27,c.sage,.45)
      put(cx-.02,1.75,.96,.96,.28,c.walnut,.08,true)
      put(cx-.04,1.73,1,1,.065,c.oak,.36,true)
      put(cx+.2,2.15,.45,.28,.055,c.white,.44)
      put(width-.55,1.16,.35,2.15,.42,c.walnut)
      put(width-.38,1.42,.05,1.58,.65,c.dark,.42)
      put(width-.99,.32,.49,.5,.52,c.stone,.025,true)
      for(const [a,b] of [[.06,-.12],[.2,.05],[-.13,.12],[.02,.06]])put(width-1+a,.32+b,.46,.46,.33,c.green,.53+a,true)
      labels.push({room:0,x:cx,z:depth-2})
    }
  }
  return {width,depth,parts,labels}
}
