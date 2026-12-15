export const states = ["Abierta","Próxima","Completa","En explotación"] as const
export type PropertyState = typeof states[number]

export type Property = {
  slug:string
  name:string
  city:string
  area:string
  state:PropertyState
  funded:number
  minimum:number
  size:number
  baths:number
  roomSizes:number[]
  prices:number[]
  occupancy:number
  acquisition:number
  improvements:number
  closing:number
  costs:{ operations:number, management:number, reserve:number }
  horizon:number
  dates:[string,string,string,string]
  summary:string
  conversion:string
  location:string
  strategy:string
  risk:string
  question:[string,string]
  alt:string
}

export const properties: Property[] = [
  {
    slug:"chamberi-central", name:"Chamberí Central", city:"Madrid", area:"Chamberí",
    state:"Abierta", funded:72, minimum:1000, size:152, baths:3,
    roomSizes:[16,15,14,13,12,12], prices:[950,900,850,825,800,775], occupancy:95,
    acquisition:506000, improvements:49000, closing:45000,
    costs:{operations:435,management:360,reserve:150}, horizon:5,
    dates:["Ene 2027","Feb 2027","Mar — Abr 2027","May 2027"],
    summary:"Una vivienda de techos altos y balcones a la calle en el entorno de Quevedo. Conservamos las molduras y el parqué en espiga y reservamos el salón más luminoso como punto de encuentro para seis residentes.",
    conversion:"El antiguo despacho y el comedor independiente pasan a ser dos dormitorios. La cocina se abre al comedor de diario y la nueva carpintería de nogal integra almacenaje, iluminación y zonas de trabajo.",
    location:"El eje entre Quevedo y Canal conecta con Moncloa y el centro de Madrid. La cercanía a centros universitarios, hospitales y oficinas permite orientar la vivienda a perfiles con calendarios distintos.",
    strategy:"Seis contratos individuales de media y larga estancia para profesionales desplazados y estudiantes de posgrado. Las entradas se escalonan para reducir los cambios simultáneos de inquilino.",
    risk:"El presupuesto contempla conservar el suelo existente. Si aparecen daños bajo el parqué, la reparación puede retrasar la primera ocupación.",
    question:["¿Cómo se comparten los baños?","El proyecto dispone de tres baños completos, uno por cada dos dormitorios. Se reserva una zona independiente para lavandería."],
    alt:"Salón con balcones de hierro, sofá de lino y paneles de nogal en Chamberí"
  },
  {
    slug:"valencia-ruzafa", name:"Ruzafa", city:"Valencia", area:"Ruzafa",
    state:"Abierta", funded:48, minimum:500, size:124, baths:2,
    roomSizes:[16,14,13,12,11], prices:[745,705,680,645,625], occupancy:94,
    acquisition:286000, improvements:46000, closing:28000,
    costs:{operations:378,management:248,reserve:110}, horizon:5,
    dates:["Feb 2027","Mar 2027","Abr — May 2027","Jun 2027"],
    summary:"La recuperación de una vivienda pasante con vigas vistas junto al mercado de Ruzafa. Las cinco habitaciones se organizan entre la fachada y el patio para aprovechar la ventilación cruzada.",
    conversion:"Recuperamos la madera de las vigas, mejoramos el aislamiento acústico y sustituimos el pasillo de servicio por una cocina compartida con una mesa de gran formato. Cada dormitorio recibe un escritorio y armario propios.",
    location:"El mercado, la estación del Nord y el parque Central articulan desplazamientos a pie. El análisis se centra en personas que trabajan en el centro y en las conexiones hacia los campus.",
    strategy:"La propuesta combina contratos de curso académico con estancias de profesionales. La puesta en alquiler se inicia antes del verano para preparar el curso siguiente.",
    risk:"Los periodos entre cursos pueden reducir la ocupación. El estado de la estructura de madera también condiciona la ejecución de la obra.",
    question:["¿Qué se incluye en el equipamiento?","Las habitaciones cuentan con cama, escritorio, silla, luz de lectura y armario. La cocina incluye electrodomésticos y menaje compartido."],
    alt:"Salón valenciano con vigas de madera, ventanales y tonos terracota"
  },
  {
    slug:"malaga-centro", name:"Málaga Centro", city:"Málaga", area:"Centro",
    state:"Próxima", funded:0, minimum:1000, size:112, baths:2,
    roomSizes:[18,15,14,12], prices:[840,785,760,715], occupancy:92,
    acquisition:297000, improvements:35000, closing:28000,
    costs:{operations:370,management:222,reserve:100}, horizon:6,
    dates:["Mar 2027","Abr 2027","May — Jun 2027","Jul 2027"],
    summary:"Cuatro habitaciones en una vivienda próxima al Guadalmedina. La terraza y el salón se mantienen como espacios comunes para disfrutar de la luz del sur durante todo el año.",
    conversion:"Reordenamos el acceso a la terraza, instalamos protección solar y sustituimos las ventanas para mejorar el confort térmico. Los dormitorios se amueblan con materiales resistentes y fáciles de mantener.",
    location:"El entorno del centro y la Alameda facilita el acceso al tren de cercanías y al metro. Estudiamos especialmente la demanda de profesionales de empresas tecnológicas y sanitarias.",
    strategy:"Alquiler residencial por habitaciones para personas que se trasladan a la ciudad por trabajo o estudios. La proyección excluye las rentas turísticas.",
    risk:"El consumo de climatización en verano y la evolución del alquiler residencial pueden modificar el margen previsto.",
    question:["¿Se contempla el alquiler turístico?","La estrategia se centra en el uso residencial. La estimación económica se calcula con rentas mensuales por habitación y sin tarifas por noche."],
    alt:"Vivienda mediterránea en Málaga con terraza soleada y mobiliario claro"
  },
  {
    slug:"tetuan-select", name:"Tetuán Select", city:"Madrid", area:"Tetuán",
    state:"Completa", funded:100, minimum:500, size:118, baths:2,
    roomSizes:[15,14,13,12,11], prices:[825,795,755,730,695], occupancy:94,
    acquisition:335000, improvements:49000, closing:36000,
    costs:{operations:400,management:275,reserve:130}, horizon:5,
    dates:["Oct 2026","Nov 2026","Dic 2026 — Ene 2027","Feb 2027"],
    summary:"Un piso de esquina en el entorno de Cuatro Caminos. El proyecto aprovecha su doble orientación para crear cinco dormitorios con luz natural y una amplia estancia de uso común.",
    conversion:"Desplazamos el acceso a la cocina para ganar una zona de comedor. Renovamos la instalación eléctrica, incorporamos aislamiento en los tabiques y aprovechamos la carpintería a medida para guardar equipaje.",
    location:"La proximidad al eje de oficinas de la Castellana y las conexiones de Cuatro Caminos permiten cubrir trayectos frecuentes hacia el centro y el norte de Madrid.",
    strategy:"La vivienda se dirige a residentes con jornadas híbridas. Se prevé fibra, una mesa de trabajo en cada habitación y un protocolo de mantenimiento preventivo.",
    risk:"La renovación de las instalaciones puede alargar el plazo de adecuación. Los costes de suministros afectan al resultado disponible.",
    question:["¿Puedo participar si la financiación está completa?","El capital previsto ya está cubierto. Puedes consultar otras viviendas abiertas o solicitar información sobre oportunidades similares."],
    alt:"Apartamento contemporáneo de Tetuán con grandes ventanas y mobiliario de diseño"
  },
  {
    slug:"salamanca-12", name:"Salamanca 12", city:"Madrid", area:"Salamanca",
    state:"En explotación", funded:100, minimum:2500, size:165, baths:3,
    roomSizes:[17,16,15,14,13,12], prices:[1090,1040,990,960,925,895], occupancy:96,
    acquisition:624000, improvements:42000, closing:54000,
    costs:{operations:530,management:414,reserve:160}, horizon:7,
    dates:["Jul 2025","Ago 2025","Sep — Oct 2025","Nov 2025"],
    summary:"Seis dormitorios y un salón común en una finca de fachada clásica del barrio de Salamanca. La intervención mantiene las carpinterías originales y prioriza el descanso y la privacidad.",
    conversion:"Unificamos dos estancias interiores en una cocina comedor, rehabilitamos las contraventanas y colocamos cerramientos acústicos en los dormitorios. Las puertas originales delimitan las zonas de día y descanso.",
    location:"El entorno de Lista combina comercio de proximidad, escuelas de negocios y centros clínicos. La conexión con el eje de Goya favorece desplazamientos sin coche.",
    strategy:"Contratos residenciales para profesionales y estudiantes de máster, con inventario individual y revisión del estado de cada estancia en cada cambio de residente.",
    risk:"Una cuota extraordinaria de la comunidad o reparaciones en la finca histórica pueden reducir la cantidad distribuible.",
    question:["¿Qué información permite seguir la explotación?","El informe mensual separa cobros, costes, reservas e incidencias. El área de inversor permite consultar una muestra de esta información."],
    alt:"Salón clásico de Madrid con molduras, tapicería clara y lámpara escultural"
  },
  {
    slug:"eixample", name:"Eixample", city:"Barcelona", area:"L’Eixample",
    state:"En explotación", funded:100, minimum:1000, size:139, baths:2,
    roomSizes:[17,15,14,13,12], prices:[950,900,870,855,825], occupancy:95,
    acquisition:439000, improvements:39000, closing:42000,
    costs:{operations:440,management:310,reserve:137}, horizon:6,
    dates:["Ago 2025","Sep 2025","Oct — Nov 2025","Dic 2025"],
    summary:"Una vivienda con galería en el Eixample barcelonés. Cinco dormitorios comparten un comedor que recupera el pavimento hidráulico y la luz del patio de manzana.",
    conversion:"Restauramos el pavimento y la bóveda catalana, actualizamos los baños y transformamos la galería en un rincón de lectura. La iluminación regulable permite combinar estudio y descanso.",
    location:"La trama del Eixample conecta pequeños comercios, servicios y transporte metropolitano. El análisis considera el acceso a centros docentes y oficinas repartidos por la ciudad.",
    strategy:"Gestión residencial por habitación con seguimiento de renovaciones, condiciones de habitabilidad y límites de renta que resulten aplicables a cada contrato.",
    risk:"La normativa local sobre alquiler y los límites de renta pueden afectar a la explotación y exigir ajustes en los contratos o en los ingresos.",
    question:["¿Cómo se revisa el precio del alquiler?","Se contrasta con la demanda y con los límites legales aplicables en cada renovación. Las proyecciones son ilustrativas y no sustituyen esa comprobación."],
    alt:"Galería luminosa, suelos hidráulicos y bóveda catalana en el Eixample"
  }
]

export const findProperty = (slug:string) => properties.find(p => p.slug === slug)
export const picture = (p:Property, key = "salon") => `/images/properties/${p.slug}/${key}.webp`
export const detailPath = (p:Property) => "/oportunidades/" + p.slug
export const inquiry = (p:Property) => "/contacto?inmueble=" + p.slug
export const gallery = (p:Property) => [
  { key:"salon", label:"Salón", alt:p.alt },
  { key:"dormitorio", label:"Dormitorio", alt:"Dormitorio amueblado en " + p.name },
  { key:"cocina", label:"Cocina", alt:"Cocina y comedor de " + p.name },
  ...(p.slug === "chamberi-central" ? [
    { key:"bano", label:"Baño", alt:"Baño con ducha y lavabo de piedra en Chamberí" },
    { key:"estudio", label:"Zona de estudio", alt:"Escritorio junto a la ventana de un dormitorio en Chamberí" }
  ]:[])
]
