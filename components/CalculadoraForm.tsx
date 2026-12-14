"use client";

import { useState } from "react";
import type { ResultadoCostos } from "@/lib/domain/calculadora";

export default function CalculadoraForm({ paisId }: { paisId: string }) {
  const [meses, setMeses] = useState(6);
  const [resultado, setResultado] = useState<ResultadoCostos | null>(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  async function calcular() {
    setError("");
    setCargando(true);
    try {
      const res = await fetch("/api/calculadora", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paisId, meses }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Error al calcular");
        setResultado(null);
      } else {
        setResultado(data);
      }
    } catch {
      setError("Error de conexión");
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="border rounded-lg p-4 mt-4">
      <h3 className="font-semibold mb-3">Calculadora de costos</h3>
      <div className="flex items-center gap-3 mb-4">
        <label className="text-sm">Duración (meses):</label>
        <input
          type="number"
          min={1}
          max={24}
          value={meses}
          onChange={(e) => setMeses(Number(e.target.value))}
          className="border rounded px-2 py-1 w-20"
        />
        <button
          onClick={calcular}
          disabled={cargando}
          className="bg-blue-600 text-white px-4 py-1.5 rounded text-sm hover:bg-blue-700 disabled:opacity-50"
        >
          {cargando ? "Calculando..." : "Calcular"}
        </button>
      </div>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      {resultado && (
        <div className="text-sm grid gap-1">
          <p>Pasaje: ${resultado.pasaje.min} - ${resultado.pasaje.max}</p>
          <p>Alojamiento ({meses} meses): ${resultado.alojamientoTotal}</p>
          <p>Alimentación ({meses} meses): ${resultado.alimentacionTotal}</p>
          <p>Visa + Seguro: ${resultado.gastosFijos}</p>
          <p className="font-bold mt-2 text-base">
            Total estimado: ${resultado.totalMin} - ${resultado.totalMax}
          </p>
        </div>
      )}
    </div>
  );
}
