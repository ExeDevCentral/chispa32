"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, Home, Wrench, AlertTriangle } from "lucide-react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("[Chispa32 Bench Error]", error);
  }, [error]);

  return (
    <section
      className="container mx-auto px-4 py-16 sm:py-24 max-w-2xl"
      aria-labelledby="error-heading"
    >
      <div className="bg-[#191C21] border-4 border-[#2D323B] rounded-2xl overflow-hidden shadow-2xl text-[#EAE3D5]">
        <div className="hazard-stripes h-2 w-full" aria-hidden="true" />

        <div className="p-6 sm:p-8 space-y-6">
          {/* Header estilo instrumento */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#343A46] pb-4 font-mono text-xs">
            <div className="flex items-center gap-2 text-[#FF6B6B] font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>FAULT 0x50 // EXCEPCIÓN EN BANCO</span>
            </div>
            <span className="bg-[#331C1C] text-[#FF8A8A] border border-[#5A2929] px-2 py-0.5 rounded text-[10px] font-bold">
              WDT RESET REQUERIDO
            </span>
          </div>

          <div className="space-y-2">
            <h1
              id="error-heading"
              className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#FAF8F3]"
            >
              Interrupción inesperada en la lectura
            </h1>
            <p className="text-sm text-[#B7B0A2] leading-relaxed">
              Ocurrió una falla al renderizar esta vista del taller. Podés reintentar el ciclo
              de carga o volver al banco principal sin perder tu sesión.
            </p>
          </div>

          {/* Readout serial */}
          <div className="bg-[#121418] border border-[#2D323B] rounded-xl p-4 font-mono text-xs space-y-1.5">
            <p className="text-[#8C94A0]">&gt; rst:0x0f (SW_CPU_RESET), boot:0x13 (SPI_FAST_FLASH_BOOT)</p>
            <p className="text-[#FF6B6B]">
              &gt; ERR_MSG: {error.message || "Error interno de aplicación"}
            </p>
            {error.digest && (
              <p className="text-[#FFB300]">
                &gt; DIGEST_ID: {error.digest}
              </p>
            )}
            <p className="text-[#38D39F]">
              &gt; SUGERENCIA: Ejecutar reset suave o regresar a /
            </p>
          </div>

          {/* Acciones de recuperación */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2 font-mono">
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FF5500] hover:bg-[#E64D00] text-white font-bold text-xs uppercase tracking-wider transition-colors border border-[#D94800]"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Reintentar lectura
            </button>

            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#262B33] hover:bg-[#323842] text-[#FAF8F3] font-bold text-xs uppercase tracking-wider transition-colors border border-[#3A414D]"
            >
              <Home className="w-4 h-4 text-[#FF5500]" aria-hidden="true" />
              Volver al banco principal
            </Link>

            <Link
              href="/panel/nuevo-ticket"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-transparent hover:bg-[#262B33] text-[#C9C2B5] font-bold text-xs uppercase tracking-wider transition-colors border border-[#3A414D]"
            >
              <Wrench className="w-4 h-4 -rotate-45 text-[#FF5500]" aria-hidden="true" />
              Ingresar placa
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
