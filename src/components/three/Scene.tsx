"use client"

import { Canvas, useThree } from "@react-three/fiber"
import { useLayoutEffect, useMemo, useRef } from "react"
import { Color, InstancedMesh, Matrix4, OrthographicCamera, Vector3, Quaternion, NoToneMapping } from "three"
import type { Block, Plan } from "./apartment"

type Props = {
  plan:Plan
  selected:number
  select:(room:number)=>void
  rotation:number
  zoom:number
  fail:()=>void
  ready:()=>void
}
const accent=new Color("#CDF36C")
function Furniture({blocks,round,select,selected}:{blocks:Block[],round:boolean,select:Props["select"],selected:number}){
  const mesh=useRef<InstancedMesh>(null)
  const invalidate=useThree(s=>s.invalidate)
  useLayoutEffect(()=>{
    const model=mesh.current
    if(!model)return
    const m=new Matrix4(),q=new Quaternion(),size=new Vector3(),position=new Vector3(),color=new Color()
    blocks.forEach(({x,z,base,h,w,d,color:tone,room},i)=>{
      m.compose(position.set(x+w/2,base+h/2,z+d/2),q,size.set(w,h,d))
      model.setMatrixAt(i,m)
      color.set(tone)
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
  },[blocks,selected,invalidate])
  return <instancedMesh ref={mesh} args={[undefined,undefined,blocks.length]} castShadow receiveShadow
    onClick={e=>{if(e.delta>5||e.instanceId===undefined)return; e.stopPropagation(); select(blocks[e.instanceId].room)}}>
    {round?<cylinderGeometry args={[.5,.5,1,24]}/>:<boxGeometry/>}
    <meshStandardMaterial roughness={.82}/>
  </instancedMesh>
}
function Model({plan,rotation,zoom,selected,select,fail,ready}:Props){
  const {size,camera,invalidate,gl}=useThree()
  const [faces,disks]=useMemo(()=>[plan.parts.filter(b=>!b.disk),plan.parts.filter(b=>b.disk)],[plan])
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
    <directionalLight castShadow position={[7,14,9]} color="#fff4dd" intensity={2.2}
      shadow-mapSize={[1024,1024]} shadow-normalBias={.028} shadow-bias={-.0002}
      shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={12} shadow-camera-bottom={-12}/>
    <group rotation={[0,rotation,0]}>
      <group position={[-plan.width/2,0,-plan.depth/2]}>
        <Furniture blocks={faces} round={false} select={select} selected={selected}/>
        <Furniture blocks={disks} round select={select} selected={selected}/>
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
