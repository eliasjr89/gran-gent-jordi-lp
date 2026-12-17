import type { Metadata } from "next";
import type { ReactNode } from "react";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
export const metadata: Metadata = {
  title: "Gran Gent · Jordi LP | Las risas no tienen edad",
  description: "El espectáculo de humor de Jordi LP para teatros, ayuntamientos y eventos privados. Prepara tu evento directamente con Jordi.",
};
export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="es" className={GeistSans.variable}><head><link rel="stylesheet" href="/cartel.css" /></head><body>{children}</body></html>;
}
