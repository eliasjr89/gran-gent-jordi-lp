# Gran Gent y Jordi LP

Proyecto en español. Revisión 8cd68fa. La web tiene dos vistas independientes. Conserva la navegación entre ellas, las imágenes reales y la adaptación móvil.

## Arranque
Con Node.js 22 y npm, abre una terminal en la carpeta que contiene package.json y ejecuta

```sh
npm ci
npm run dev
```

Visita http://localhost:3000/ para Gran Gent y http://localhost:3000/jordi-lp/ para Jordi LP. Usa `npm run build` para regenerar la web estática en out/. Publica el contenido de out/ en la raíz del dominio. Si usas Vercel, selecciona el proyecto Next.js. No hace falta la cuenta original para ejecutarlo en local.

## Archivos clave

- app/page.tsx y app/jordi-lp/page.tsx definen las dos rutas.
- app/layout.tsx y app/globals.css contienen la base común.
- components/Cartel.tsx contiene las secciones y el formulario.
- public/cartel.css controla la presentación y public/interactions.js las interacciones y el envío.
- config/site.ts centraliza los canales de contacto.
- public/images, public/fonts y public/gran-gent-dossier.pdf contienen los recursos. Se conservan también fotos alternativas del repositorio.
- Next.js 16, React 19, TypeScript y Tailwind CSS 4. Las versiones exactas están en package-lock.json.

## Para la IA que retoma el proyecto

Empieza revisando el botón «Continuar en WhatsApp». El usuario indicó que al editar el mensaje y pulsarlo no se abría el chat. La última versión ya intenta resolverlo mediante un formulario GET a api.whatsapp.com y el evento formdata. Falta confirmar el comportamiento en un iPhone real. Prueba ambas vistas en Safari y en el navegador integrado, además de escritorio. Comprueba que se conserva la última edición, incluidos acentos, saltos de línea, & y +. Verifica el destinatario provisional 34607223738. No envíes mensajes reales durante las pruebas. El cliente confirma el envío en WhatsApp.

El correo y formEndpoint están vacíos. Antes de activar el correo revisa el flujo alternativo del formulario y confirma la dirección con el propietario. Mantén las claves privadas fuera del frontend. Instagram está configurado como jordilp_show. YouTube y Facebook están pendientes. El vídeo se añadirá más adelante.

Comprueba que el botón flotante no cubra Instagram, que fecha y localidad no se solapen y que el menú y el diálogo funcionen con teclado. Conserva el lema «Haciendo lo mismo, siempre diferente.». No vuelvas a mostrar el teléfono ni el botón de copiar número.

El ZIP de código omite el historial de Git, la configuración interna de alojamiento, dependencias instaladas y archivos generados. Trabaja sobre el código fuente, no sobre el HTML compilado.
