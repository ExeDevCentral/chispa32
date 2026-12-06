import Link from "next/link";
import { Wrench, ArrowRight, ShieldCheck, Terminal, CheckSquare } from "lucide-react";
import { whatsappUrl } from "@/lib/site-config";
import { BenchMonitor } from "@/components/marketing/BenchMonitor";
import { DecodeText, Magnetic } from "@/src/components/fx";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-14 sm:py-20 text-[#191C21]">
      
      {/* Marcadores de regla milimetrada en esquinas */}
      <div className="absolute top-3 left-4 font-mono text-[10px] text-[#A69E8F] tracking-widest hidden md:block">
        [TALLER ELECTRÓNICO ROSARIO — BANCO #01]
      </div>
      <div className="absolute top-3 right-4 font-mono text-[10px] text-[#A69E8F] tracking-widest hidden md:block">
        ESPRESSIF ESP32 / S2 / S3 / C3 / ESP8266
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="flex flex-col items-center text-center">
          
          {/* Badge Stamped estilo etiqueta técnica de taller */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded bg-[#EAE3D5] border-2 border-[#C8BFA8] text-[#191C21] text-xs font-mono font-bold mb-6 uppercase tracking-wider shadow-sm">
            <span className="w-2.5 h-2.5 bg-[#FF5500] rounded-sm" />
            <DecodeText text="Servicio Técnico Embebido • Reparación & Reflasheo en Rosario" />
          </div>

          {/* Heading Principal */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight max-w-4xl text-[#191C21] uppercase leading-[1.05]">
            Taller de reparación y reflasheo de microcontroladores{" "}
            <span className="bg-[#191C21] text-[#FAF8F3] px-3 py-0.5 inline-block transform -rotate-1 rounded-sm border-b-4 border-[#FF5500]">
              ESP32 & IoT
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-xl text-[#524B3E] max-w-2xl font-medium leading-relaxed">
            ¿Placa brickeada, bootloader roto, firmware trabado o código que se cuelga? 
            Diagnóstico a bajo nivel con banco de pruebas UART, recuperación de flash SPI y puesta a punto.
          </p>

          {/* Botones de Acción de Taller */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto font-mono">
            <Magnetic className="w-full sm:w-auto">
              <Link
                href="/panel/nuevo-ticket"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#FF5500] hover:bg-[#E64D00] text-white font-bold text-sm sm:text-base transition-all shadow-md hover:-translate-y-0.5 uppercase tracking-wider border border-[#D94800]"
              >
                <Wrench className="w-5 h-5 -rotate-45" />
                Ingresar Placa a Taller
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Magnetic>

            <a
              href={whatsappUrl("Hola Chispa32 — tengo una placa ESP32 con problemas para revisar en taller")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#191C21] hover:bg-[#2C3038] text-[#FAF8F3] font-bold text-sm sm:text-base transition-all shadow-md hover:-translate-y-0.5 uppercase tracking-wider"
            >
              <Terminal className="w-5 h-5 text-[#FF5500]" />
              Consulta Rápida de Guardia
            </a>
          </div>

          {/* Tarjeta de Banco de Pruebas Interactivo (Monitor Serial + Sonda Lógica) */}
          <BenchMonitor />

          {/* Badges de Garantía de Taller */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl pt-6 text-[#524B3E] text-xs sm:text-sm font-mono font-bold">
            <div className="flex items-center justify-center gap-2">
              <CheckSquare className="w-4 h-4 text-[#FF5500]" /> Test en Banco Físico
            </div>
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#2E7D32]" /> Diagnóstico 24/48hs
            </div>
            <div className="flex items-center justify-center gap-2">
              <Wrench className="w-4 h-4 text-[#FF5500]" /> Tasmota • ESPHome
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="text-[#191C21]">🇦🇷 Rosario</span> Recepción Local
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
