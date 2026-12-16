"use client"

import { Canvas, useThree } from "@react-three/fiber"
import { useLayoutEffect, useMemo, useRef } from "react"
import { Color, InstancedMesh, Matrix4, OrthographicCamera, Vector3, Quaternion, NoToneMapping } from "three"
import { CanvasTexture, SRGBColorSpace } from "three"
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"
import type { Block, Plan } from "./apartment"

type Props = {
  phase:number
  plan:Plan
  selected:number
  select:(room:number)=>void
  rotation:number
  zoom:number
  fail:()=>void
  ready:()=>void
}
const accent=new Color("#b5e65a")
function surface(kind:Block["kind"]){
  const c=document.createElement("canvas")
  c.width=c.height=256
  const g=c.getContext("2d")!
  g.fillStyle="#fff";g.fillRect(0,0,256,256)
  let seed=414
  const random=()=>{seed=seed*16807%2147483647;return seed/2147483647}
  const fabric=kind==="fabric"
  for(let i=0;i< (fabric?512:780);i++){
    const y=random()*256
    g.strokeStyle="rgba(81,52,29,"+(random()*.2)+")"
    g.lineWidth=random()*.8
    g.beginPath()
    if(fabric){
      g.moveTo(i<256?i:0,i<256?0:i-256)
      g.lineTo(i<256?i:256,i<256?256:i-256)
    }else{
      const x=random()*256-60
      g.moveTo(x,y);g.bezierCurveTo(x+37,y+1,x+72,y-2,x+120,y)
    }
    g.stroke()
  }
  if(kind==="floor")for(let i=0;i<16;i++){
    g.fillStyle="rgba(102,74,45,"+(random()*.15)+")";g.fillRect(0,i*16,256,16)
    g.fillStyle="#65482755";g.fillRect(0,16*i,256,1);g.fillRect((i*69)%256,i*16,1,16)
  }
  const map=new CanvasTexture(c)
  map.colorSpace=SRGBColorSpace
  return map
}
function Furniture({blocks,phase,select,selected}:{blocks:Block[],phase:number,select:Props["select"],selected:number}){
  const {kind,disk}=blocks[0]
  const soft=kind==="fabric"
  const texture=useMemo(()=>["floor","fabric","oak"].includes(kind||"")?surface(kind):null,[kind])
  const rounded=useMemo(()=>soft&&!disk?new RoundedBoxGeometry(1,1,1,2,.14):null,[soft,disk])
  useLayoutEffect(()=>()=>{texture?.dispose();rounded?.dispose()},[texture,rounded])
  const mesh=useRef<InstancedMesh>(null)
  const invalidate=useThree(s=>s.invalidate)
  useLayoutEffect(()=>{
    const model=mesh.current
    if(!model)return
    const m=new Matrix4(),q=new Quaternion(),size=new Vector3(),position=new Vector3(),color=new Color()
    blocks.forEach(({x,z,base,h,w,d,color:tone,room},i)=>{
      const t=Math.max(0,Math.min(1,phase-1))
      const fitted=["frame","floor","wall","glass"].includes(kind||"")?1:Math.min(1,Math.max(0,(phase-2-.75*((room+1)%5)/4)*1.45))
      const slide=kind==="wall"?(1-t)*(room%2?-.58:.42):0
      q.setFromAxisAngle(new Vector3(0,0,1),kind==="leaf"?Math.sin(i)*.78:0)
      m.compose(position.set(x+w/2+slide,base+h/2,z+d/2),q,size.set(w*fitted,h*fitted,d*fitted))
      model.setMatrixAt(i,m)
      color.set(tone)
      if(kind==="floor")color.lerp(new Color("#b8af9e"),1-Math.min(1,Math.max(0,phase-2)))
      if(kind==="wall"&&phase<2)color.lerp(accent,1-Math.abs(phase-1))
      if(selected>0){
        if(room===selected)color.lerp(accent,h<.06?.58:.1)
        else color.multiplyScalar(.52)
      }
      model.setColorAt(i,color)
    })
    model.instanceMatrix.needsUpdate=true
    if(model.instanceColor)model.instanceColor.needsUpdate=true
    model.computeBoundingSphere()
    invalidate()
  },[blocks,selected,invalidate,phase,kind])
  return <instancedMesh ref={mesh} args={[undefined,undefined,blocks.length]} castShadow receiveShadow
    onClick={e=>{if(e.delta>5||e.instanceId===undefined)return; e.stopPropagation(); select(blocks[e.instanceId].room)}}>
    {kind==="leaf"?<sphereGeometry args={[.5,12,10]}/>:disk?<cylinderGeometry args={[.48,.5,1,28]}/>:rounded?<primitive object={rounded} attach="geometry"/>:<boxGeometry/>}
    <meshStandardMaterial map={texture} transparent={kind==="glass"} opacity={kind==="glass"?.36:1} roughness={kind==="glass"?.16:soft?.95:.56}/>
  </instancedMesh>
}
function Model({plan,phase,rotation,zoom,selected,select,fail,ready}:Props){
  const {size,camera,invalidate,gl}=useThree()
  const groups=useMemo(()=>{
    const result=new Map<string,Block[]>()
    for(const b of plan.parts){
      const key=b.kind+String(b.disk)
      if(!result.has(key))result.set(key,[])
      result.get(key)!.push(b)
    }
    return [...result.entries()]
  },[plan])
  useLayoutEffect(()=>{
    const canvas=gl.domElement
    let frame=0
    const rendered=()=>{
      frame=requestAnimationFrame(()=>{
        canvas.removeEventListener("webglcontextlost",onFault)
        ready()
      })
    }
    const onFault=()=>cancelAnimationFrame(frame)
    canvas.addEventListener("webglcontextlost",onFault)
    const target=gl.info.render
    const check=()=>{
      if(target.frame>0)rendered()
      else frame=requestAnimationFrame(check)
    }
    frame=requestAnimationFrame(check)
    const onLoss=()=>fail()
    canvas.addEventListener("webglcontextlost",onLoss)
    return ()=>{canvas.removeEventListener("webglcontextlost",onLoss);canvas.removeEventListener("webglcontextlost",onFault);cancelAnimationFrame(frame)}
  },[gl,fail,ready])
  useLayoutEffect(()=>{
    if(!(camera instanceof OrthographicCamera))return
    const width=Math.abs(Math.cos(rotation)*plan.width)+Math.abs(Math.sin(rotation)*plan.depth)
    const height=(Math.abs(Math.sin(rotation)*plan.width)+Math.abs(Math.cos(rotation)*plan.depth))*.78+1.35
    camera.zoom=Math.min(size.width/(width+1.2),size.height/(height+1.65))*zoom
    camera.lookAt(0,0,0)
    camera.updateProjectionMatrix()
    invalidate()
  },[camera,invalidate,rotation,plan,size.width,size.height,zoom])
  return <>
    <hemisphereLight args={["#fff7e6","#c0c6b8",1.82]}/>
    <directionalLight castShadow position={[7,14,9]} color="#fff4dd" intensity={1.42+phase*.28}
      shadow-mapSize={[2048,2048]} shadow-normalBias={.028} shadow-bias={-.0002}
      shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={12} shadow-camera-bottom={-12}/>
    <group rotation={[0,rotation,0]}>
      <group position={[-plan.width/2,0,-plan.depth/2]}>
        {groups.map(([id,blocks])=><Furniture key={id} blocks={blocks} phase={phase} select={select} selected={selected}/>)}
      </group>
    </group>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.48,0]} receiveShadow>
      <planeGeometry args={[50,50]}/><shadowMaterial transparent opacity={.32}/>
    </mesh>
  </>
}

export default function Scene(props:Props){
  return <Canvas shadows orthographic camera={{position:[0,15,12],near:.01,far:90}} gl={{antialias:true,alpha:true,preserveDrawingBuffer:true,toneMapping:NoToneMapping}} dpr={[1,1.8]} frameloop="demand">
    <Model {...props}/>
  </Canvas>
}
