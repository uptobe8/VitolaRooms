import Editor from "@/components/dashboard/Editor"
export const metadata={title:"Mi perfil"}

export default function Profile(){
  return <>
    <div className="dash-intro"><div><h1>Mi perfil</h1><p>Personaliza tu experiencia en el área de inversor.</p></div></div>
    <Editor/>
  </>
}
