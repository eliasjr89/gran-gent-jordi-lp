import { site } from "../config/site";

export function Logo() {
  return <a className="logo" href="/jordi-lp/" aria-label="Jordi LP, página del artista">Jordi LP</a>;
}
export function Header({ artist = false }: { artist?: boolean }) {
  return <header><Logo/>
    <div className="view-switch" role="navigation" aria-label="Seleccionar vista">
      <a href="/jordi-lp/" aria-current={artist ? "page" : undefined}>Jordi LP <small>El artista</small></a>
      <a href="/" aria-current={artist ? undefined : "page"}>Gran Gent <small>El espectáculo</small></a>
    </div>
    <button type="button" className="menu" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav">Menú <span aria-hidden="true">☰</span></button>
    <nav id="nav" aria-label="Secciones de esta vista">
      {artist ? <><a href="#jordi">Trayectoria</a><a href="#eventos-privados">Eventos privados</a></> :
        <><a href="#idea">El espectáculo</a><a href="#programadores">Programadores</a><a href="#faq">Preguntas frecuentes</a></>}
      <a href="#contacto">Contacto</a>
    </nav>
  </header>;
}
export function Hero() {
  return <section className="hero" aria-labelledby="title"><div className="lights" aria-hidden="true"><i/><i/><i/></div>
    <div className="sky-photo">
      <img src="/images/jordi-senalando.jpg" alt="Jordi LP sonríe y señala al público sobre fondo oscuro" fetchPriority="high" width="1102" height="1289"/>
    </div>
    <div className="hero-copy"><h1 id="title"><span className="ice">SHOW</span><span className="gold">GRAN GENT!!</span></h1>
    <p className="intro script">Un show para todos los públicos, con <em>SENTIDO DEL HUMOR</em></p>
    <p className="motto ruled">Las risas no tienen edad</p><p className="hero-tailor">Cada evento se hace <strong>a medida según el público</strong>, sobre todo los privados.</p><div className="hero-links"><a className="cta" href={whatsappLink("Hola, Jordi. ¿Podemos consultar una fecha para Gran Gent?")} target="_top">Consultar disponibilidad</a><a href="#idea">Ver el espectáculo</a></div></div>
    <svg className="curve" preserveAspectRatio="none" viewBox="0 0 1000 48" aria-hidden="true"><path d="M0 5 Q480 78 1000 5 V48 H0Z" fill="#fbf5e9"/><path d="M0 5 Q480 78 1000 5" fill="none" stroke="white" strokeWidth="7"/></svg>
  </section>;
}
export function Idea() {
  return <section id="idea" className="idea light" aria-labelledby="idea-title"><img src="/images/jordi-pasillo.jpg" alt="Jordi actúa con el micrófono entre el público del teatro" loading="lazy"/><div className="copy"><span className="tag">01 · El espectáculo</span><h2 id="idea-title">El humor nos une a todos.</h2><p>Un espectáculo que combina risas, recuerdos y actualidad, con el sello inconfundible de Jordi LP.</p>
  <ul className="show-list">
    <li><strong>Canciones emblemáticas</strong><span>Melodías que el público reconoce y canta.</span></li>
    <li><strong>Imitaciones</strong><span>Voces y personajes de la cultura popular.</span></li>
    <li><strong>Monólogos</strong><span>Humor cercano, con referencias compartidas.</span></li>
    <li><strong>Interacción con el público</strong><span>Jordi baja al patio de butacas y hace partícipe a la sala.</span></li>
    <li><strong>Nostalgia</strong><span>Recuerdos de varias generaciones, contados con cariño.</span></li>
  </ul>
  {/* TODO datos por confirmar con Jordi: descanso, edad recomendada, necesidades técnicas y caché. No publicar cifras sin confirmación. */}
  <ul className="show-facts">
    <li><strong>Duración</strong><span>Aprox. 1 h 30 min, adaptable al formato.</span></li>
    <li><strong>Idioma</strong><span>Catalán o castellano, según la programación.</span></li>
    <li><strong>Público</strong><span>Todos los públicos, con cariño especial por las personas mayores.</span></li>
    <li><strong>A medida</strong><span>Repertorio, tono y ritmo se adaptan a cada público.</span></li>
  </ul>
  </div></section>;
}
export function Programadores() {
  return <section id="programadores" className="programmers" aria-labelledby="programmers-title">
    <div className="copy"><span className="tag">02 · Programación</span><h2 id="programmers-title">Para teatros, ayuntamientos y eventos.</h2>
    <p><em>Gran Gent</em> encaja en teatros, ciclos culturales, fiestas locales, semanas de las personas mayores y eventos privados. Cuéntanos la fecha, el espacio y el público previsto.</p>
    <ol className="steps">
      <li><strong>1. Consulta la fecha</strong><span>Escríbenos por WhatsApp o con el formulario: localidad, fecha aproximada y tipo de espacio.</span></li>
      <li><strong>2. Conocemos a tu público</strong><span>Cuéntanos quién viene y qué celebráis: Jordi adapta repertorio, tono, duración e idioma. Puedes descargar el dossier para tu equipo.</span></li>
      <li><strong>3. A escena</strong><span>Confirmamos la contratación y Jordi se encarga de que la sala se ría.</span></li>
    </ol>
    <div className="programmers-actions"><a className="dossier" href="/gran-gent-dossier.pdf" download>Descargar dossier (PDF)</a></div>
    </div>
    <div className="gallery"><img src="/images/jordi-gesto.jpg" alt="Jordi LP con gesto de sorpresa sobre fondo oscuro" loading="lazy"/><div className="audience-pair"><img src="/images/jordi-elvis.jpg" alt="Jordi en el escenario con Elvis Presley proyectado en la pantalla" loading="lazy"/><img src="/images/jordi-butacas.jpg" alt="Jordi actúa junto a las primeras filas del patio de butacas" loading="lazy"/></div></div>
  </section>;
}
export function Faq() {
  const items: [string, string][] = [
    ["¿Para qué público es Gran Gent?", "Para todos los públicos, con un cariño especial por las personas mayores: canciones, imitaciones y recuerdos que varias generaciones comparten."],
    ["¿En qué espacios puede actuar?", "Teatros, auditorios, centros cívicos, fiestas locales y eventos privados. Cuéntanos tu espacio y vemos cómo adaptarlo."],
    ["¿Cómo consulto una fecha?", "Por WhatsApp o con el formulario de contratación de esta página: dinos localidad, fecha aproximada y tipo de evento, y te respondemos con disponibilidad."],
    ["¿Tenéis dossier para programadores?", "Sí, puedes descargar el dossier en PDF desde la sección de programación para compartirlo con tu equipo."],
    ["¿Cuánto dura el espectáculo?", "Aproximadamente una hora y media (1 h 30 min), adaptable al formato de cada programación y a tu horario."],
    ["¿En qué idioma actúa?", "En catalán o en castellano, según la programación y el público."],
    ["¿El show es siempre igual?", "No. Cada evento se hace a medida en función del público, sobre todo los privados: repertorio, tono, duración e idioma se adaptan a los invitados y al motivo de la celebración."],
  ];
  return <section id="faq" className="faq light" aria-labelledby="faq-title"><div className="copy"><span className="tag">03 · Preguntas frecuentes</span><h2 id="faq-title">Antes de contratar.</h2>
  <div className="faq-list">{items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div>
  <img src="/images/jordi-lp-cartel-sonrisa.jpg" alt="Cartel de Jordi LP sonriendo sobre fondo oscuro" loading="lazy"/></section>;
}
export function Biografia() {
  return (
    <section id="jordi" className="bio">
      <div className="bio-heading">
        <div className="copy">
          <span className="tag">El artista</span>
          <h2>Una trayectoria única.</h2>
          <p>Humor, televisión, teatro y una personalidad reconocible, con la que varias generaciones han disfrutado y siguen disfrutando.</p>
        </div>
      </div>
      <img src="/images/jordi-salto.jpg" alt="Jordi durante un salto en paracaídas" loading="lazy"/>
    </section>
  );
}
export function Expansion() {
  return <section id="expansion" className="expansion light" aria-label="Galería del espectáculo"><div className="copy"><span className="tag">En directo</span><h2>Así se vive Gran Gent.</h2><p>Jordi entre el público, bajo los focos y con la sala entregada.</p></div><div className="gallery"><img src="/images/jordi-entrevista.jpg" alt="Jordi acerca el micrófono a una espectadora en el patio de butacas" loading="lazy"/><div className="audience-pair"><img src="/images/jordi-perfil.jpg" alt="Jordi de perfil bajo la luz del escenario" loading="lazy"/><img src="/images/jordi-lp-cartel.jpg" alt="Cartel de Jordi LP sobre fondo oscuro" loading="lazy"/></div></div></section>;
}

export function PruebaSocial() {
  const reels: [string, string, string][] = [
    ["Gira Gran Gent por Girona", "https://www.instagram.com/reel/DZs7flPAZm8/", "Ver reel de la gira en Instagram"],
    ["Figueres, teatro lleno", "https://www.instagram.com/reel/DWZBCImjEIR/", "Ver reel de Figueres en Instagram"],
    ["Martorell, más de 1.600 personas", "https://www.instagram.com/reel/DK8FqWioI9U/", "Ver reel de Martorell en Instagram"],
  ];
  return <section id="prueba-social" className="proof light" aria-labelledby="proof-title">
    <div className="copy"><span className="tag">Prueba social</span><h2 id="proof-title">Salas llenas, público entregado.</h2>
    <p><em>Gran Gent</em> gira con la <strong>Diputació de Girona</strong> por Figueres, Peralada, Llançà, Blanes y Sant Antoni de Calonge, con teatros llenos y el público participando con las linternas del móvil.</p>
    <ul className="proof-list">
      <li><strong>Teatre de Blanes</strong><span>Gran afluencia en la Setmana pels Drets de les Persones Grans (TV La Selva).</span></li>
      <li><strong>Calonge, Sala Fontova</strong><span>Show Gran Gent en la Festa Major: canciones, imitaciones, monólogos e interacción.</span></li>
      <li><strong>Begues y Salou</strong><span>Actuaciones en el Teatre El Goula y en la Fiesta Mayor de Invierno.</span></li>
      <li><strong>Hostal de la Gavina (S'Agaró)</strong><span>Evento privado premium junto a Bentley y Lamborghini.</span></li>
    </ul>
    <div className="origin"><h3>El origen del nombre</h3><p>En la Trobada de la Gent Gran de <strong>Martorell</strong>, ante más de <strong>1.600 personas</strong> en Can Oliveres, Jordi propuso cambiar «gent gran» por <em>«gran gent»</em>: dignificar a las personas mayores es el corazón del espectáculo.</p></div>
    <div className="reels" aria-label="Vídeos en Instagram">
      {reels.map(([title, url, label]) => <a key={url} className="reel" href={url} target="_blank" rel="noopener noreferrer" aria-label={label}><span className="reel-play" aria-hidden="true">▶</span><strong>{title}</strong><span>Ver en Instagram</span></a>)}
    </div></div></section>;
}
export function Formatos() {
  const items: [string, string][] = [
    ["Teatros y auditorios", "Gran Gent completo, aprox. 1 h 30 min, en catalán o castellano."],
    ["Ayuntamientos y ciclos", "Semanas de las personas mayores, fiestas locales y homenajes."],
    ["Eventos privados a medida", "Cumpleaños, bodas y celebraciones adaptadas a los invitados."],
    ["Empresas", "Convenciones empresariales, presentación de productos y publicidad."],
    ["Coach y formatos especiales", "Intervenciones a medida según el objetivo del evento."],
  ];
  return <section id="formatos" className="formats" aria-labelledby="formats-title">
    <div className="copy"><span className="tag">Formatos</span><h2 id="formats-title">Un show para cada público.</h2>
    <p>Todo se adapta a quién tienes delante: repertorio, tono, duración e idioma, sobre todo en eventos privados.</p>
    <ul className="formats-list">{items.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}</ul></div></section>;
}
function whatsappLink(message = "Hola, Jordi. Me interesa contratar Gran Gent para un evento.") {
  const params = new URLSearchParams({ phone: site.whatsapp.replace(/\D/g, ""), text: message });
  return "https://api.whatsapp.com/send?" + params.toString();
}

export function EventosPrivados() {
  return (
    <section id="eventos-privados" className="private-events" aria-labelledby="events-title">
      <div className="events-copy">
        <span className="events-label">Jordi LP · Eventos privados</span>
        <h2 id="events-title">¿Y si actúo en <em>tu próxima fiesta?</em></h2>
        <p>Un aniversario en casa, una comida de empresa o esa fiesta que lleváis meses preparando. Cada evento privado se hace <strong>a medida según el público</strong>: cuéntame a quién vas a reunir y daremos forma al show juntos.</p>
        <ul className="services-list" aria-label="Servicios de Jordi LP">
          <li>Cumpleaños y aniversarios</li><li>Bodas</li><li>Convenciones empresariales</li>
          <li>Presentación de productos</li><li>Publicidad</li><li>Coach y eventos a medida</li>
        </ul>
        <a className="cta wa-action" href={whatsappLink("Hola, Jordi. Estoy organizando un evento privado y me gustaría consultar tu disponibilidad.")} target="_top" rel="noopener noreferrer" aria-label="Hablemos por WhatsApp sobre tu evento privado"><WhatsAppIcon/> Hablemos</a>
      </div>
      <img src="/images/jordi-eventos.jpg" alt="Jordi LP con el micrófono y la mano extendida hacia el público" width="1290" height="1261" loading="lazy"/>
    </section>
  );
}
export function Contacto({ artist = false }: { artist?: boolean } = {}) {
  return <section className="contact" id="contacto"><h2 className="script">{artist ? <>¿Preparamos <em>tu evento?</em></> : <>¿Y si llevamos <em>Gran Gent</em> a toda <em className="stroke">España</em>?</>}</h2><div className="contact-options"><a className="cta wa-action" href={whatsappLink(artist ? "Hola, Jordi. Me gustaría hablar sobre un evento." : undefined)} target="_top" rel="noopener noreferrer"><WhatsAppIcon/> Hablemos, Jordi.</a><button className="form-link" type="button" aria-haspopup="dialog">Abrir formulario de contratación</button></div></section>;
}
export function Footer() {
  return <footer><Logo/><span className="ruled">Un escenario, miles de historias</span><div className="socials" aria-label="Redes sociales">

    <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram de Jordi LP, @jordilp_show"><svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17" cy="7" r="1.3"/></svg></a>
    </div></footer>;
}
function WhatsAppIcon() {
  return (
    <svg className="whatsapp-icon" aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
  );
}

export function WhatsAppButton({ floating = false, artist = false }: { floating?: boolean; artist?: boolean }) {
  return (
    <a className={floating ? "wa wa-floating" : "wa wa-panel"} href={whatsappLink(artist ? "Hola, Jordi. Estoy preparando un evento privado y me gustaría consultar tu disponibilidad." : undefined)}
      target="_top" rel="noopener noreferrer" aria-label="Contactar con Jordi por WhatsApp">
      <WhatsAppIcon/>
      <span>{floating ? "WhatsApp" : "Hablar con Jordi por WhatsApp"}</span>
    </a>
  );
}

export function Booking({ artist = false }: { artist?: boolean }) {
  const emailMode = Boolean(site.email || site.formEndpoint);
  return <dialog id="booking" aria-labelledby="booking-title">
    <button type="button" className="close" aria-label="Cerrar panel">×</button>
    <h2 id="booking-title">Hablemos, <em>Jordi.</em></h2>
    <p>{artist ? "Cuéntame qué estás preparando." : "Consulta una fecha para Gran Gent."}</p>
    <form action={emailMode ? undefined : "https://api.whatsapp.com/send"} method={emailMode ? "post" : "get"}>
      <label>Tipo de evento<select name="tipo" defaultValue="" required>
        <option value="" disabled>Selecciona una opción</option>
        {(artist ? ["Fiesta privada", "Evento de empresa", "Aniversario", "Otro"] : ["Teatro", "Programa cultural", "Fiesta local", "Otro"]).map(x => <option key={x}>{x}</option>)}
      </select></label>
      <label>Tu nombre<input name="nombre" autoComplete="name" maxLength={120} required/></label>
      <label>Entidad / organización<input name="entidad" autoComplete="organization" maxLength={160}/></label>
      <label>Localidad<input name="localidad" autoComplete="address-level2" maxLength={120} required/></label>
      <label className="wide">Fecha aproximada<input type="date" name="fecha"/></label>
      <label className="wide date-choice"><input type="checkbox" name="sinfecha"/> Todavía sin fecha</label>
      <label className="wide">Cuéntanos cómo es el público / qué celebráis (opcional)<textarea name="publico" rows={2} maxLength={600} placeholder="Ej.: homenaje a personas mayores, cumpleaños de 70, cena de empresa…"/></label>
      <label className="wide">¿Algo más? (opcional)<textarea name="mensaje" rows={2} maxLength={1400}/></label>
      {emailMode && <label className="wide">Correo electrónico<input name="correo" type="email" autoComplete="email" required/></label>}
      {!emailMode && <label className="wide message-preview">Tu mensaje para Jordi (editable)<textarea id="message-text" name="text" required rows={5}/></label>}
      <button className="cta wide" type="submit">{emailMode ? "Enviar consulta" : "Continuar en WhatsApp"}</button>
    </form><p className="status" role="status" aria-live="polite"></p>
  </dialog>;
}
