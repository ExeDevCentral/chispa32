"use client";

import { useState } from "react";
import Link from "next/link";
import { Gauge, ArrowUpRight, Wrench } from "lucide-react";
import {
  BENCH_PRESETS,
  buildBenchTicketHref,
  type PinState,
} from "@/lib/bench-diagnostics";
import { BorderBeam } from "@/src/components/fx";

function pinBadgeClasses(state: PinState): string {
  switch (state) {
    case "HIGH":
      return "bg-[#1C3329] text-[#38D39F] border-[#235840]";
    case "LOW":
      return "bg-[#2C2518] text-[#FFB300] border-[#5C4820]";
    case "FAULT":
      return "bg-[#331C1C] text-[#FF6B6B] border-[#5E2828]";
    case "IDLE":
      return "bg-[#242931] text-[#9FA6B2] border-[#343A46]";
  }
}

export function BenchMonitor() {
  const [activeId, setActiveId] = useState<string>(BENCH_PRESETS[0].id);
  const preset = BENCH_PRESETS.find((item) => item.id === activeId) ?? BENCH_PRESETS[0];

  const vinBadgeClasses =
    preset.vinStatus === "OK"
      ? "text-[#38D39F] bg-[#1C3329] border-[#235840]"
      : "text-[#FF6B6B] bg-[#331C1C] border-[#5E2828]";

  return (
    <div className="relative mt-12 w-full max-w-2xl bg-[#191C21] border-4 border-[#2D323B] rounded-xl shadow-xl text-left font-mono text-xs text-[#EAE3D5] overflow-hidden fx-hairline fx-inner-highlight">
      <BorderBeam color="#FF5500" />
      {/* Header del instrumento */}
      <div className="px-5 pt-4 pb-3 border-b border-[#343A46] flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-2 text-[#9FA6B2]">
          <Gauge className="w-4 h-4 text-[#FF5500] shrink-0" aria-hidden="true" />
          <span className="font-bold text-[#FAF8F3]">
            BANCO_PRUEBAS_01 // UART {preset.baudRate} BAUD
          </span>
        </div>
        <span
          className={`font-bold px-2 py-0.5 rounded text-[10px] border ${vinBadgeClasses}`}
        >
          VOLTAJE VIN: {preset.vinVoltage} [{preset.vinStatus}]
        </span>
      </div>

      {/* Selector táctil de fallas de taller */}
      <div
        role="tablist"
        aria-label="Simulador de diagnósticos en banco ESP32"
        className="px-4 py-2.5 bg-[#13161B] border-b border-[#2D323B] grid grid-cols-2 sm:grid-cols-4 gap-1.5"
      >
        {BENCH_PRESETS.map((item) => {
          const isSelected = item.id === preset.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`bench-panel-${item.id}`}
              id={`bench-tab-${item.id}`}
              onClick={() => setActiveId(item.id)}
              className={`px-2.5 py-2 rounded-md text-[10px] font-bold uppercase tracking-wide transition-colors text-left truncate border ${
                isSelected
                  ? "bg-[#FF5500] text-white border-[#FF7A33] shadow-sm"
                  : "bg-[#1D2128] text-[#9FA6B2] border-[#2D323B] hover:text-[#FAF8F3] hover:border-[#4A5260]"
              }`}
            >
              {item.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Telemetría de pines de strapping + readout serial */}
      <div
        id={`bench-panel-${preset.id}`}
        role="tabpanel"
        aria-labelledby={`bench-tab-${preset.id}`}
        className="p-5 space-y-3"
      >
        {/* Indicadores de pines */}
        <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-[#2A2F38]">
          <span className="text-[10px] text-[#8C94A0] uppercase tracking-wider mr-1">
            Sonda:
          </span>
          {preset.pins.map((p) => (
            <span
              key={p.pin}
              className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[10px] font-bold ${pinBadgeClasses(
                p.state
              )}`}
            >
              <span>{p.pin}</span>
              <span className="opacity-80">{p.state}</span>
            </span>
          ))}
        </div>

        {/* Readout de banco */}
        <div className="space-y-1.5 text-[11px] sm:text-xs leading-relaxed">
          <p className="text-[#8C94A0]">&gt; {preset.probeLine}</p>
          <p className="text-[#FFB300]">&gt; {preset.chipLine}</p>
          <p className="text-[#FF6B6B] font-bold">&gt; {preset.symptomLine}</p>
          <p className="text-[#FAF8F3] bg-[#242933] p-2.5 rounded my-2 border-l-2 border-[#FF5500]">
            <Wrench
              className="w-3.5 h-3.5 inline-block mr-1.5 -mt-0.5 text-[#FF9E79]"
              aria-hidden="true"
            />
            <strong className="text-[#FF9E79]">ACCIÓN TALLER CHISPA32:</strong>{" "}
            {preset.actionText}
          </p>
          <p className="text-[#38D39F] font-bold">&gt; {preset.resultLine}</p>
        </div>

        {/* Handoff directo a nuevo ticket pre-llenado */}
        <div className="pt-3 border-t border-[#2A2F38] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]">
          <span className="text-[#9FA6B2]">
            ¿Tu placa presenta este comportamiento?
          </span>
          <Link
            href={buildBenchTicketHref(preset)}
            className="inline-flex items-center gap-1 text-[#FF8A4C] hover:text-[#FAF8F3] font-bold uppercase tracking-wider transition-colors"
          >
            Ingresar orden con este síntoma
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
