import Link from "next/link";
import type { Metadata } from "next";
import { Cpu, Home, Wrench, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "404 — Ruta no encontrada",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section
      className="container mx-auto px-4 py-16 sm:py-24 max-w-2xl"
      aria-labelledby="not-found-heading"
    >
      <div className="bg-[#FAF8F3] border-2 border-[#C8BFA8] rounded-2xl overflow-hidden shadow-xl">
        <div className="hazard-stripes h-2 w-full" aria-hidden="true" />

        <div className="p-6 sm:p-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#EAE3D5] border border-[#C8BFA8] text-[#191C21] text-xs font-mono font-bold uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5 text-[#FF5500]" aria-hidden="true" />
            ERR 404 // PINOUT NO ENCONTRADO
          </div>

          <div className="space-y-2">
            <h1
              id="not-found-heading"
              className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#191C21]"
            >
              Esta dirección de memoria está vacía
            </h1>
            <p className="text-sm sm:text-base text-[#524B3E] leading-relaxed">
              La ruta que buscás no existe en el banco de Chispa32 o fue movida a otro sector.
              Volvé al inicio o ingresá directamente tu placa para diagnóstico.
            </p>
          </div>

          {/* Consola compacta */}
          <div className="bg-[#191C21] border-2 border-[#2D323B] rounded-xl p-4 font-mono text-xs text-[#EAE3D5] space-y-1">
            <p className="text-[#8C94A0]">&gt; probe_route() --target=requested_uri</p>
            <p className="text-[#FFB300]">&gt; STATUS: 0x404 NOT_FOUND (Flash offset sin partición)</p>
            <p className="text-[#38D39F]">&gt; FALLBACK: Redirigir a banco principal / o /panel/nuevo-ticket</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2 font-mono">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#191C21] hover:bg-[#2C3038] text-[#FAF8F3] font-bold text-xs uppercase tracking-wider transition-colors"
            >
              <Home className="w-4 h-4 text-[#FF5500]" aria-hidden="true" />
              Ir al inicio
            </Link>

            <Link
              href="/panel/nuevo-ticket"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF5500] hover:bg-[#E64D00] text-white font-bold text-xs uppercase tracking-wider transition-colors border border-[#D94800]"
            >
              <Wrench className="w-4 h-4 -rotate-45" aria-hidden="true" />
              Ingresar placa a taller
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
