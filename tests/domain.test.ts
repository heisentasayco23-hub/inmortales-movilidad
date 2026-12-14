import { describe, it, expect } from "vitest";
import { evaluarElegibilidad } from "../lib/domain/elegibilidad";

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
