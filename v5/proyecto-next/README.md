# Vitola Rooms

La distribución sin servidor se abre desde index.html en la raíz del ZIP descomprimido. Conserva la carpeta web junto al archivo. Para regenerarla ejecuta npm run build y npm run html. La salida estará en HTML. El formulario y la sesión de demostración requieren la versión Next.js.

Web en español con Next.js 15, React, TypeScript, Tailwind, Framer Motion y React Three Fiber. Incluye seis viviendas, planos interactivos, simulador de rendimientos, documentos PDF y una cartera de demostración.

## Ejecutar

Con Node.js 24 y npm, abre la carpeta del proyecto y ejecuta

```sh
npm ci
npm run dev
```

Abre [localhost:3000](http://localhost:3000). Para producción con servidor Node usa `npm run build` y luego `npm start`.

## Experiencia arquitectónica

El hero conserva la comparación original/final, incorpora estados de acabados y amueblamiento, un despiece interactivo y una perspectiva calculada sobre una malla de profundidad fotográfica. La perspectiva es de ángulo limitado: no equivale a un levantamiento arquitectónico ni a un modelo fotorrealista navegable de 360 grados. Se renderiza mediante WebGL y tiene una alternativa de malla Canvas 2D; el plano 3D independiente conserva la exploración tridimensional libre. Los recursos son locales y las visualizaciones son conceptuales.

## Configuración

- Define `NEXT_PUBLIC_SITE_URL` con el dominio definitivo antes de compilar. Consulta `.env.example`.
- El formulario guarda un JSON por consulta en `.vitola/consultas`. Usa un volumen privado persistente y con permisos de escritura en `VITOLA_DATA_DIR`. El servidor necesita disco persistente. No envía correo. Ejecuta `npm run consultas` para listar referencias y `npm run consultas -- VR-XXXXXXXX` con una referencia real para leerla. Utiliza el mismo directorio en el servidor y en la terminal.
- El catálogo, los escenarios y la cartera están en `src/data` y `src/lib/economics.ts`. Las imágenes y fuentes son locales.
- El acceso inversor habilita una sesión de demostración. Las preferencias de perfil duran una pestaña. No uses la cuenta de demostración para datos personales, transacciones ni documentos confidenciales.

## Antes de ofrecer inversiones

Sustituye los proyectos y cifras ilustrativos por información verificada. Añade los datos reales del titular indicados en `.env.example` antes de compilar. Valida las condiciones jurídicas, la normativa de inversión y el tratamiento y conservación de consultas. La contratación, la autenticación individual y los pagos reales quedan fuera de esta demostración.

## Comprobaciones

`npm run typecheck`, `npm run lint` y `npm test`. Para la prueba de navegación, instala Chromium con `npx playwright install chromium` y ejecuta `npm run test:e2e` con el servidor iniciado.
