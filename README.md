# Gran Gent · Jordi LP

Landing promocional del espectáculo **Gran Gent** y del artista **Jordi LP** (humorista, cantante e imitador), orientada a teatros, ayuntamientos, programadores culturales y organizadores de eventos privados que quieran consultar disponibilidad y contratar directamente.

> «Las risas no tienen edad» · «Haciendo lo mismo, siempre diferente.»

## Qué incluye

- **Dos vistas** enlazadas por un selector superior:
  - `/` — *Gran Gent*, el espectáculo: hero teatral, ficha del show (duración aprox. **1 h 30 min**, **catalán o castellano**, todos los públicos), bloque para programadores con contratación en 3 pasos y dossier PDF descargable, prueba social real, formatos, galería, preguntas frecuentes y contacto.
  - `/jordi-lp/` — *Jordi LP*, el artista: trayectoria, eventos privados y servicios.
- **Mensaje central**: cada evento se hace **a medida según el público**, sobre todo los privados (repertorio, tono, duración e idioma se adaptan a los invitados y al motivo).
- **Prueba social veraz** (sin testimonios inventados): gira con la Diputació de Girona (Figueres, Peralada, Llançà, Blanes y Sant Antoni de Calonge), Teatre de Blanes, Calonge (Sala Fontova), Begues, Salou, evento premium en el Hostal de la Gavina y el origen del nombre en Martorell ante más de 1.600 personas, con enlaces a reels de Instagram.
- **Servicios**: espectáculo para teatros y ayuntamientos, eventos privados a medida, convenciones empresariales, presentación de productos, publicidad y coach.
- **Contratación por WhatsApp**: botones directos y formulario (nombre, entidad, localidad, fecha, tipo de evento y cómo es el público / qué se celebra) que genera un mensaje pre-rellenado con `encodeURIComponent`. El teléfono **nunca se muestra como texto** y no hay email visible.
- **Instagram**: [@jordilp_show](https://www.instagram.com/jordilp_show/).
- Responsive (móvil, tablet y escritorio), imágenes reales centradas en el artista, accesibilidad (salto al contenido, foco visible, `aria-label`, contraste) y SEO básico (`robots.ts`, `sitemap.ts`, Open Graph).

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, exportación estática)
- [React 19](https://react.dev/) + TypeScript
- Tailwind CSS 4 (base) + CSS propio en `public/cartel.css`
- Interacciones en `public/interactions.js` (menú, diálogo de contratación, mensaje de WhatsApp)

## Estructura

```text
app/page.tsx            Vista Gran Gent (/)
app/jordi-lp/page.tsx   Vista Jordi LP (/jordi-lp/)
app/layout.tsx          Base común y metadatos
app/robots.ts           robots.txt
app/sitemap.ts          sitemap.xml
components/Cartel.tsx   Secciones (hero, espectáculo, programadores,
                        prueba social, formatos, FAQ, formulario…)
config/site.ts          Canales de contacto (WhatsApp, Instagram…)
public/cartel.css       Presentación
public/interactions.js  Interacciones y envío a WhatsApp
public/images/          Fotografías reales
public/gran-gent-dossier.pdf  Dossier para programadores
```

## Ejecutar en local

Requiere Node.js 22 y npm.

```sh
npm ci
npm run dev
```

Abre http://localhost:3000/ (Gran Gent) y http://localhost:3000/jordi-lp/ (Jordi LP).

## Build

```sh
npm run build
```

Genera la web estática en `out/` (rutas `/`, `/jordi-lp/`, `robots.txt` y `sitemap.xml`).

## Despliegue en Vercel

1. Sube el repositorio a GitHub.
2. En [vercel.com](https://vercel.com), **Add New → Project** e importa el repositorio.
3. Vercel detecta Next.js automáticamente: no hace falta cambiar comandos (`npm run build`) ni variables de entorno.
4. **Deploy**. Cada `push` a la rama principal redespliega la web.
5. Opcional: en **Settings → Domains** conecta el dominio propio y actualiza las URLs absolutas de Open Graph y del sitemap (`app/page.tsx`, `app/jordi-lp/page.tsx`, `app/sitemap.ts`).

También puede publicarse el contenido de `out/` en cualquier hosting estático.

## Configuración

Los canales de contacto viven en `config/site.ts`:

- `whatsapp`: número internacional con prefijo de país, solo para construir los enlaces (no se muestra en la página).
- `instagram`: URL del perfil.
- `email` / `formEndpoint`: vacíos a propósito; si se rellenan, el formulario pasa a enviar por correo/endpoint en lugar de WhatsApp. Confirma la dirección con el propietario antes de activarlo.
- `youtube` / `facebook`: pendientes.

## Pendiente de confirmar con el cliente

Duración exacta con descanso, edad recomendada, necesidades técnicas/rider, caché, vídeo teaser, testimonios reales con permiso, próximas fechas y dominio propio. No publicar cifras ni testimonios sin confirmación.
