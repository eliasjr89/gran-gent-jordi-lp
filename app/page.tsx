import Script from "next/script";
import { site } from "../config/site";
import { Header, Hero, Idea, Programadores, PruebaSocial, Formatos, Expansion, Faq, Contacto, Footer, Booking, WhatsAppButton } from "../components/Cartel";
export const metadata = {
  openGraph: { title: "Gran Gent · El espectáculo de Jordi LP", description: "Las risas no tienen edad. Gran Gent, el espectáculo de Jordi LP: aprox. 1 h 30 min, en catalán o castellano y a medida según el público. Consulta fechas.", url: "https://gran-gent-jordi-lp.deluxesalamander10.chatgpt.site/", images: [{url: "https://gran-gent-jordi-lp.deluxesalamander10.chatgpt.site/images/jordi-senalando.jpg", alt: "Gran Gent · El espectáculo de Jordi LP"}] },
  twitter: { card: "summary_large_image", title: "Gran Gent · El espectáculo de Jordi LP", images: ["https://gran-gent-jordi-lp.deluxesalamander10.chatgpt.site/images/jordi-senalando.jpg"] },
};
export default function Page() {
  return <div id="cartel" data-settings={JSON.stringify(site)}>
    <a className="skip" href="#idea">Saltar al contenido</a>
    <main><div className="stage" id="gran-gent"><Header/><Hero/></div><Idea/><Programadores/><PruebaSocial/><Formatos/><Expansion/><Faq/><Contacto/></main>
    <Footer/><WhatsAppButton floating/><Booking/><Script src="/interactions.js" strategy="afterInteractive"/>
  </div>;
}
