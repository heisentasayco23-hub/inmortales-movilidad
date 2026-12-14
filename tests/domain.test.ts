import { describe, it, expect } from "vitest";
import { evaluarElegibilidad } from "../lib/domain/elegibilidad";
import { calcularCostosTotales } from "../lib/domain/calculadora";

describe("elegibilidad", () => {
  it("rechaza ciclo insuficiente", () => {
    const r = evaluarElegibilidad({ ciclo: 4, cicloMinimo: 6, homologacion: 90 });
    expect(r.permite).toBe(false);
    expect(r.bloqueos.some((b) => b.compuerta === "ciclo")).toBe(true);
  });

  it("rechaza homologación menor a 70%", () => {
    const r = evaluarElegibilidad({ ciclo: 7, cicloMinimo: 6, homologacion: 64 });
    expect(r.permite).toBe(false);
    expect(r.bloqueos.some((b) => b.compuerta === "homologacion")).toBe(true);
  });

  it("acepta el límite exacto de 70%", () => {
    const r = evaluarElegibilidad({ ciclo: 6, cicloMinimo: 6, homologacion: 70 });
    expect(r.permite).toBe(true);
  });

  it("acepta el límite exacto de ciclo mínimo", () => {
    const r = evaluarElegibilidad({ ciclo: 6, cicloMinimo: 6, homologacion: 80 });
    expect(r.permite).toBe(true);
  });

  it("rechaza cuando ambos criterios fallan", () => {
    const r = evaluarElegibilidad({ ciclo: 4, cicloMinimo: 6, homologacion: 60 });
    expect(r.permite).toBe(false);
    expect(r.bloqueos.length).toBe(2);
  });
});

describe("calculadora de costos", () => {
  it("calcula correctamente costos para 6 meses", () => {
    const r = calcularCostosTotales({
      pasajeMin: 800,
      pasajeMax: 1200,
      alojamientoMes: 600,
      alimentacionMes: 300,
      visa: 80,
      seguro: 50,
      meses: 6,
    });
    expect(r.alojamientoTotal).toBe(3600);
    expect(r.alimentacionTotal).toBe(1800);
    expect(r.gastosFijos).toBe(130);
    expect(r.totalMin).toBe(6330);
    expect(r.totalMax).toBe(6730);
  });

  it("calcula correctamente costos para 1 mes", () => {
    const r = calcularCostosTotales({
      pasajeMin: 500,
      pasajeMax: 900,
      alojamientoMes: 400,
      alimentacionMes: 200,
      visa: 40,
      seguro: 30,
      meses: 1,
    });
    expect(r.totalMin).toBe(1170);
    expect(r.totalMax).toBe(1570);
  });
});
