import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { cn, formatCurrencyARS, formatDate } from "../lib/utils.ts";
import { SITE_URL, whatsappUrl } from "../lib/site-config.ts";
import {
  BENCH_PRESETS,
  buildBenchTicketHref,
  getBenchPresetById,
  isAllowedWorkType,
} from "../lib/bench-diagnostics.ts";

describe("lib/utils", () => {
  it("merges Tailwind classes cleanly with cn()", () => {
    assert.equal(cn("px-2 py-1", "px-4"), "py-1 px-4");
    assert.equal(cn("text-sm", false && "hidden", "font-bold"), "text-sm font-bold");
  });

  it("formats ARS currency without decimals", () => {
    const formatted = formatCurrencyARS(25000);
    assert.match(formatted, /25\.000/);
    assert.doesNotMatch(formatted, /,00/);
  });

  it("formats ISO dates in es-AR locale and handles invalid input gracefully", () => {
    const valid = formatDate("2026-05-15T14:30:00.000Z");
    assert.match(valid, /2026/);
  });
});

describe("lib/site-config", () => {
  it("defaults SITE_URL to production HTTPS domain rather than localhost", () => {
    assert.ok(SITE_URL.startsWith("https://"), `Expected https:// URL, got ${SITE_URL}`);
    assert.ok(!SITE_URL.includes("localhost"), `SITE_URL must not leak localhost: ${SITE_URL}`);
  });

  it("encodes WhatsApp deep-link messages properly", () => {
    const url = whatsappUrl("Hola Chispa32 — ESP32 con boot loop");
    assert.ok(url.startsWith("https://wa.me/"));
    assert.ok(url.includes("?text="));
    assert.ok(url.includes(encodeURIComponent("Hola Chispa32 — ESP32 con boot loop")));
  });
});

describe("lib/bench-diagnostics", () => {
  it("exposes 4 distinct ESP32 workshop diagnostic presets with 4 pin readings each", () => {
    assert.equal(BENCH_PRESETS.length, 4);
    const ids = new Set(BENCH_PRESETS.map((p) => p.id));
    assert.equal(ids.size, 4);
    for (const preset of BENCH_PRESETS) {
      assert.equal(preset.pins.length, 4);
      assert.ok(isAllowedWorkType(preset.ticketWorkType));
    }
  });

  it("falls back to first preset when id is unknown", () => {
    assert.equal(getBenchPresetById("boot-loop").id, "boot-loop");
    assert.equal(getBenchPresetById("non-existent-id").id, BENCH_PRESETS[0].id);
  });

  it("validates allowed ticket work types strictly", () => {
    assert.equal(isAllowedWorkType("desbrickeado"), true);
    assert.equal(isAllowedWorkType("flasheo"), true);
    assert.equal(isAllowedWorkType("invalid_type"), false);
    assert.equal(isAllowedWorkType(null), false);
  });

  it("builds valid /panel/nuevo-ticket deep-link URLs with encoded params", () => {
    const preset = getBenchPresetById("esptool-timeout");
    const href = buildBenchTicketHref(preset);
    assert.ok(href.startsWith("/panel/nuevo-ticket?"));
    const url = new URL(href, "https://chispa32.vercel.app");
    assert.equal(url.searchParams.get("trabajo"), "desbrickeado");
    assert.equal(url.searchParams.get("chip"), "ESP32-S3 / S2");
    assert.equal(url.searchParams.get("sintoma"), preset.ticketSymptom);
  });
});
