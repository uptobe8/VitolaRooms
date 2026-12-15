import LegalPage from "@/components/ui/LegalPage"
import { meta } from "@/lib/seo"
export const metadata=meta("Términos de inversión","Consulta el alcance de las simulaciones, el cálculo de las distribuciones y los principales riesgos inmobiliarios.","/terminos-de-inversion")
export default function Page(){
  return <LegalPage index={3} sections={[
  [
    "Carácter informativo",
    "Este sitio muestra operaciones simuladas. El catálogo y la cuenta de demostración no permiten contratar, reservar participaciones, ordenar pagos ni transferir dinero. Enviar una consulta no constituye una suscripción ni genera obligaciones económicas."
  ],
  [
    "Participación y titularidad",
    "El porcentaje simulado se obtiene dividiendo tu aportación por el capital del proyecto. En una operación real, la estructura jurídica y la documentación contractual determinarían los derechos económicos, las obligaciones y la titularidad. Una simulación no atribuye la propiedad de una vivienda."
  ],
  [
    "Ingresos y costes",
    "De las rentas cobradas se deducen los gastos de explotación, la gestión y las reservas de mantenimiento. Si existe beneficio distribuible, el modelo lo reparte mensualmente según el porcentaje de participación. El importe puede ser cero."
  ],
  [
    "Rentabilidad y fiscalidad",
    "La tasa anual estimada relaciona doce meses de beneficio proyectado con el capital total, incluidos compra, adecuación y gastos iniciales. Los cálculos excluyen la fiscalidad personal y la posible revalorización. La rentabilidad y el capital no están garantizados."
  ],
  [
    "Riesgos y salida",
    "Las vacantes, los impagos, las obras, las averías y los cambios regulatorios pueden reducir el resultado. La venta puede retrasarse o realizarse con pérdidas. La inversión puede ser ilíquida y ocasionar la pérdida parcial o total del capital."
  ],
  [
    "Decisiones de inversión",
    "Antes de invertir, revisa la documentación vinculante, los permisos, los costes, los conflictos de interés y las condiciones de salida. Valora tu situación con asesoramiento independiente. La información del sitio es general y no constituye una oferta ni una recomendación personalizada."
  ]
]}/>
}
