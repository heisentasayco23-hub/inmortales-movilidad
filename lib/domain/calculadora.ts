export type CostosEntrada = {
  pasajeMin: number;
  pasajeMax: number;
  alojamientoMes: number;
  alimentacionMes: number;
  visa: number;
  seguro: number;
  meses: number;
};

export type ResultadoCostos = {
  pasaje: { min: number; max: number };
  alojamientoTotal: number;
  alimentacionTotal: number;
  gastosFijos: number;
  totalMin: number;
  totalMax: number;
};

export function calcularCostosTotales(c: CostosEntrada): ResultadoCostos {
  const alojamientoTotal = c.alojamientoMes * c.meses;
  const alimentacionTotal = c.alimentacionMes * c.meses;
  const gastosFijos = c.visa + c.seguro;
  const totalMin = c.pasajeMin + alojamientoTotal + alimentacionTotal + gastosFijos;
  const totalMax = c.pasajeMax + alojamientoTotal + alimentacionTotal + gastosFijos;

  return {
    pasaje: { min: c.pasajeMin, max: c.pasajeMax },
    alojamientoTotal,
    alimentacionTotal,
    gastosFijos,
    totalMin,
    totalMax,
  };
}
