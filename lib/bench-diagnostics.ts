export type PinState = "HIGH" | "LOW" | "FAULT" | "IDLE";

export type WorkType = "flasheo" | "desbrickeado" | "debug" | "reparacion_hw" | "wled";

export interface BenchPinReading {
  pin: "GPIO0" | "EN" | "TX0" | "RX0";
  state: PinState;
}

export interface BenchPreset {
  id: string;
  shortLabel: string;
  baudRate: number;
  vinVoltage: string;
  vinStatus: "OK" | "BROWNOUT" | "WARN";
  pins: readonly BenchPinReading[];
  probeLine: string;
  chipLine: string;
  symptomLine: string;
  actionText: string;
  resultLine: string;
  ticketSymptom: string;
  ticketWorkType: WorkType;
  ticketChip: string;
}

export const ALLOWED_WORK_TYPES: readonly WorkType[] = [
  "flasheo",
  "desbrickeado",
  "debug",
  "reparacion_hw",
  "wled",
] as const;

export const BENCH_PRESETS: readonly BenchPreset[] = [
  {
    id: "boot-loop",
    shortLabel: "01 // Boot Loop",
    baudRate: 115200,
    vinVoltage: "5.04V",
    vinStatus: "OK",
    pins: [
      { pin: "GPIO0", state: "HIGH" },
      { pin: "EN", state: "HIGH" },
      { pin: "TX0", state: "FAULT" },
      { pin: "RX0", state: "IDLE" },
    ],
    probeLine: "Conectando sonda lógica a GPIO0 / EN / TX0 / RX0...",
    chipLine: "Chip ID detectado: ESP32-D0WD-V3 (4MB Flash SPI)",
    symptomLine: "ERROR SÍNTOMA: Bootloader checksum mismatch / Crash 0x10 (RTCWDT)",
    actionText:
      "Erase físico de particiones flash → Carga de bootloader limpio con esptool → Calibración de strapping pins.",
    resultLine: "RESULTADO: Placa 100% recuperada y validada en banco.",
    ticketSymptom: "Boot loop / Crash 0x10 (RTCWDT) o bootloader dañado",
    ticketWorkType: "desbrickeado",
    ticketChip: "ESP32-WROOM-32",
  },
  {
    id: "no-com-port",
    shortLabel: "02 // Sin COM / USB",
    baudRate: 115200,
    vinVoltage: "2.84V",
    vinStatus: "BROWNOUT",
    pins: [
      { pin: "GPIO0", state: "IDLE" },
      { pin: "EN", state: "LOW" },
      { pin: "TX0", state: "FAULT" },
      { pin: "RX0", state: "FAULT" },
    ],
    probeLine: "Midiendo riel 3V3 y líneas D+/D- en conversor CH340G / CP2102...",
    chipLine: "Regulador AMS1117-3.3 en caída de tensión (2.84V) / puente USB sin enumerar",
    symptomLine: "ERROR SÍNTOMA: Dispositivo USB desconocido / Sin puerto COM en PC",
    actionText:
      "Reemplazo de regulador AMS1117 y diodo de protección → Bypass UART directo con programador FTDI de banco.",
    resultLine: "RESULTADO: Riel 3.30V estable y puerto serial enumerando limpio.",
    ticketSymptom: "La PC no detecta puerto COM / USB o caída en riel 3.3V",
    ticketWorkType: "reparacion_hw",
    ticketChip: "ESP32-WROOM-32",
  },
  {
    id: "esptool-timeout",
    shortLabel: "03 // Timeout Esptool",
    baudRate: 460800,
    vinVoltage: "5.01V",
    vinStatus: "OK",
    pins: [
      { pin: "GPIO0", state: "LOW" },
      { pin: "EN", state: "HIGH" },
      { pin: "TX0", state: "HIGH" },
      { pin: "RX0", state: "HIGH" },
    ],
    probeLine: "Inyectando pulso de auto-reset DTR/RTS sobre circuito EN + GPIO0...",
    chipLine: "Chip detectado en Download Mode: ESP32-S3-WROOM-1 (8MB QIO)",
    symptomLine: "ERROR SÍNTOMA: Timed out waiting for packet header (Strapping bloqueado)",
    actionText:
      "Capacitor de 10µF en EN-GND + aislamiento de periféricos en GPIO2/12/15 → Flasheo verificado SHA-256.",
    resultLine: "RESULTADO: Sync UART 460800 baud sin timeouts y firmware verificado.",
    ticketSymptom: "Error esptool: Timed out waiting for packet header",
    ticketWorkType: "desbrickeado",
    ticketChip: "ESP32-S3 / S2",
  },
  {
    id: "domotica-local",
    shortLabel: "04 // Tasmota / ESPHome",
    baudRate: 115200,
    vinVoltage: "3.31V",
    vinStatus: "OK",
    pins: [
      { pin: "GPIO0", state: "LOW" },
      { pin: "EN", state: "HIGH" },
      { pin: "TX0", state: "HIGH" },
      { pin: "RX0", state: "HIGH" },
    ],
    probeLine: "Pinza pogo-pin en pads TX/RX/3V3/GND de módulo Sonoff / Shelly...",
    chipLine: "Flash SPI 2MB respaldada (backup .bin) → Compilando perfil ESPHome local",
    symptomLine: "OBJETIVO: Liberar módulo de nube propietaria para Home Assistant / MQTT",
    actionText:
      "Backup de firmware original → Flasheo limpio Tasmota/ESPHome → Test de relé y reconexión WiFi local.",
    resultLine: "RESULTADO: Control 100% local en Home Assistant con latencia <15ms.",
    ticketSymptom: "Flasheo Tasmota / ESPHome local para Home Assistant",
    ticketWorkType: "flasheo",
    ticketChip: "Sonoff / Shelly / Domótica",
  },
] as const;

export function getBenchPresetById(id: string): BenchPreset {
  return BENCH_PRESETS.find((preset) => preset.id === id) ?? BENCH_PRESETS[0];
}

export function isAllowedWorkType(value: string | null | undefined): value is WorkType {
  if (!value) return false;
  return (ALLOWED_WORK_TYPES as readonly string[]).includes(value);
}

export function buildBenchTicketHref(preset: BenchPreset): string {
  const params = new URLSearchParams({
    sintoma: preset.ticketSymptom,
    trabajo: preset.ticketWorkType,
    chip: preset.ticketChip,
  });
  return `/panel/nuevo-ticket?${params.toString()}`;
}
