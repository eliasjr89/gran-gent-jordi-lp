import Script from "next/script";
import { site } from "../../config/site";
import { Header, Biografia, EventosPrivados, Formatos, PruebaSocial, Contacto, Footer, Booking, WhatsAppButton } from "../../components/Cartel";

export const metadata = {
  openGraph: { title: "Jordi LP · El artista", description: "Humor en directo y eventos privados con Jordi LP.", url: "https://gran-gent-jordi-lp.deluxesalamander10.chatgpt.site/jordi-lp/", images: [{url: "https://gran-gent-jordi-lp.deluxesalamander10.chatgpt.site/images/jordi-retrato-oscuro.jpg", alt: "Jordi LP · El artista"}] },
  twitter: { card: "summary_large_image", title: "Jordi LP · El artista", images: ["https://gran-gent-jordi-lp.deluxesalamander10.chatgpt.site/images/jordi-retrato-oscuro.jpg"] },
  title: "Jordi LP | El artista y sus eventos privados",
  description: "Conoce la trayectoria de Jordi LP y prepara directamente con él una actuación para tu evento privado."
};

export default function ArtistPage() {
  return <div id="cartel" data-settings={JSON.stringify(site)}>
    <a className="skip" href="#jordi">Saltar al contenido</a>
    <main><div className="stage"><Header artist/>
      <section className="artist-cover">
        <img src="/images/jordi-retrato-oscuro.jpg" width="1004" height="1314" alt="Jordi LP sonríe a cámara con americana negra sobre fondo oscuro" fetchPriority="high"/>
        <div><h1>Jordi LP</h1><p className="signature script">Haciendo lo mismo, siempre <span className="stroke">diferente.</span></p><a className="cta" href="#eventos-privados">Eventos privados</a></div>
      </section>
    </div><Biografia/><EventosPrivados/><Formatos/><PruebaSocial/><Contacto artist/></main>
    <Footer/><WhatsAppButton floating artist/><Booking artist/><Script src="/interactions.js" strategy="afterInteractive"/>
  </div>;
}
