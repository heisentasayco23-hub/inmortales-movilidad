export type Compuerta = "ciclo" | "homologacion";

export type Resultado = {
  permite: boolean;
  bloqueos: { compuerta: Compuerta; mensaje: string }[];
};

export function evaluarElegibilidad(entrada: {
  ciclo: number;
  cicloMinimo: number;
  homologacion: number;
  homologacionMinima?: number;
}): Resultado {
  const bloqueos: Resultado["bloqueos"] = [];

  if (entrada.ciclo < entrada.cicloMinimo) {
    bloqueos.push({
      compuerta: "ciclo",
      mensaje: `Requiere ${entrada.cicloMinimo}.º ciclo o superior. Tu ciclo registrado es ${entrada.ciclo}.º.`,
    });
  }

  const min = entrada.homologacionMinima ?? 70;
  if (entrada.homologacion < min) {
    bloqueos.push({
      compuerta: "homologacion",
      mensaje: `Con ${entrada.homologacion}% de homologación perderías el ciclo (mínimo ${min}%).`,
    });
  }

  return { permite: bloqueos.length === 0, bloqueos };
}
