import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Simulador } from "@/components/Simulador";
import { VendedorSaiu } from "@/components/VendedorSaiu";
import { SalesSignal } from "@/components/SalesSignal";
import { Reenquadramento } from "@/components/Reenquadramento";
import { Metodo } from "@/components/Metodo";
import { Sobre } from "@/components/Sobre";
import { DiagnosticoCTA } from "@/components/DiagnosticoCTA";
import { Formulario } from "@/components/Formulario";
import { ArtigosHome } from "@/components/ArtigosHome";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Simulador />
        <VendedorSaiu />
        <SalesSignal />
        <Reenquadramento />
        <Metodo />
        <Sobre />
        <DiagnosticoCTA />
        <Formulario />
        <ArtigosHome />
      </main>
      <Footer />
    </>
  );
}
