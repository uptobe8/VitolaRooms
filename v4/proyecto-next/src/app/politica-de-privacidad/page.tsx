import LegalPage from "@/components/ui/LegalPage"
import { meta } from "@/lib/seo"
export const metadata=meta("Política de privacidad","Cómo se usan los datos que compartes con Vitola Rooms y cómo ejercer tus derechos.","/politica-de-privacidad")
export default function Page(){
  return <LegalPage index={1} sections={[
  [
    "Responsable y finalidad",
    "El equipo responsable de Vitola Rooms recibe y gestiona las consultas que envías voluntariamente. Utiliza los datos para atender tu petición y darle seguimiento. El formulario no te suscribe a publicidad."
  ],
  [
    "Datos que facilitas",
    "Recogemos nombre, apellidos, correo, teléfono opcional, rango de inversión, interés, vivienda si procede y mensaje. Guardamos también la referencia, la fecha y la versión de la política aceptada. Puedes elegir «Sin definir» como rango. Evita adjuntar información bancaria o sensible."
  ],
  [
    "Base del tratamiento",
    "Tratamos tu consulta con tu consentimiento, que puedes retirar en cualquier momento sin afectar a la licitud del tratamiento anterior. Por interés legítimo en prevenir abusos, el servidor limita temporalmente las solicitudes utilizando una huella del correo."
  ],
  [
    "Conservación y destinatarios",
    "Las consultas se guardan en archivos privados del servidor. Deben conservarse solo mientras se gestiona la petición y, en su caso, durante los plazos exigidos por ley. Pueden acceder el personal autorizado y los proveedores de alojamiento que prestan el servicio. No vendemos tus datos ni tomamos decisiones automatizadas sobre tu inversión."
  ],
  [
    "Área de demostración",
    "Los cambios de perfil se guardan en el navegador de esta pestaña. Utiliza datos ficticios. El perfil editado no se envía al servidor."
  ],
  [
    "Ejercicio de derechos",
    "Solicita acceso, rectificación, supresión, limitación, oposición o portabilidad cuando proceda mediante el canal de privacidad. Indica el correo utilizado y, si la conservas, la referencia de tu consulta. Podemos pedir información proporcionada para verificar tu identidad."
  ]
]}/>
}
