import LegalPage from "@/components/ui/LegalPage"
import { meta } from "@/lib/seo"
export const metadata=meta("Política de cookies","Información sobre las cookies técnicas y el almacenamiento de preferencias de la cuenta de demostración.","/politica-de-cookies")
export default function Page(){
  return <LegalPage index={2} sections={[
  [
    "Navegación pública",
    "Las páginas públicas funcionan sin cookies publicitarias ni herramientas de analítica de terceros. Las fotografías y las tipografías se sirven desde el propio sitio."
  ],
  [
    "Cookie de sesión",
    "Al entrar en el área de demostración se crea la cookie técnica propia vitola_demo. Permite mantener el acceso al navegar entre secciones. Se elimina al cerrar sesión y su duración está limitada a la sesión del navegador, que algunos navegadores pueden restaurar."
  ],
  [
    "Preferencias locales",
    "Al editar el perfil se utiliza la clave vitola.demo.perfil en sessionStorage para recordar el nombre, los apellidos, la ciudad y el periodo de los gráficos en esta pestaña. Los cambios se borran al salir desde el área de inversor o cerrar la pestaña."
  ],
  [
    "Control desde el navegador",
    "Puedes bloquear o borrar las cookies y los datos del sitio en la configuración de privacidad de tu navegador. Si desactivas el almacenamiento, el acceso a la demostración o el guardado de preferencias pueden dejar de funcionar."
  ]
]}/>
}
